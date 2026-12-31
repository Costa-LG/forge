package main

import (
	"database/sql"
	_ "embed"
	"errors"
	"fmt"
	"net/url"
	"path/filepath"

	_ "github.com/mattn/go-sqlite3"
)

//go:embed schema.sql
var schema string

//go:embed catalog.sql
var catalogSchema string

//go:embed study_schedule.sql
var studyScheduleSchema string

//go:embed study_practice.sql
var studyPracticeSchema string

func openDatabase(path string) (*sql.DB, error) {
	absolute, err := filepath.Abs(path)
	if err != nil {
		return nil, err
	}
	uri := url.URL{Scheme: "file", Path: absolute, RawQuery: "_foreign_keys=on&_busy_timeout=5000"}
	db, err := sql.Open("sqlite3", uri.String())
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	if err := initialize(db); err != nil {
		db.Close()
		return nil, err
	}
	return db, nil
}

func initialize(db *sql.DB) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var version int
	if err := tx.QueryRow("PRAGMA user_version").Scan(&version); err != nil {
		return err
	}
	switch version {
	case 0:
		if _, err := tx.Exec(schema); err != nil {
			return err
		}
		fallthrough
	case 1:
		if _, err := tx.Exec(catalogSchema); err != nil {
			return err
		}
		fallthrough
	case 2:
		if _, err := tx.Exec(`ALTER TABLE curricula ADD COLUMN archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1));
			DROP INDEX forge_curriculum;
			CREATE UNIQUE INDEX forge_curriculum ON curricula(topic_id) WHERE kind='forge' AND archived=0;
			PRAGMA user_version=3;`); err != nil {
			return err
		}
		fallthrough
	case 3:
		if _, err := tx.Exec(`ALTER TABLE topics ADD COLUMN image_url TEXT;
			ALTER TABLE skills ADD COLUMN image_url TEXT;
			ALTER TABLE exercises ADD COLUMN image_url TEXT;
			PRAGMA user_version=4;`); err != nil {
			return err
		}
		fallthrough
	case 4:
		if _, err := tx.Exec(`ALTER TABLE exercises ADD COLUMN archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1));
			PRAGMA user_version=5;`); err != nil {
			return err
		}
		fallthrough
	case 5:
		if _, err := tx.Exec(studyScheduleSchema); err != nil {
			return err
		}
		fallthrough
	case 6:
		if _, err := tx.Exec(studyPracticeSchema); err != nil {
			return err
		}
	case 7:
	default:
		return fmt.Errorf("versão desconhecida do banco: %d", version)
	}
	return tx.Commit()
}

var errExerciseLocked = errors.New("conclua os pré-requisitos do exercício")

func saveDay(db *sql.DB, day, exercise string, minutes int) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var id string
	if err := tx.QueryRow(`SELECT id FROM exercises WHERE archived=0 AND id=COALESCE(
 NULLIF(?, ''), (SELECT exercise_id FROM study_schedule WHERE study_date=?), 'cilindros')`, exercise, day).Scan(&id); err != nil {
		return err
	}
	var locked bool
	if err := tx.QueryRow(`SELECT count(*)>0 AND max(p.available)=0
 FROM subject_exercises e JOIN subjects s ON s.id=e.subject_id
 JOIN curricula c ON c.id=s.curriculum_id JOIN subject_access p ON p.id=s.id
 WHERE e.exercise_id=? AND c.kind='forge' AND c.archived=0
 AND NOT EXISTS(SELECT 1 FROM training_sessions WHERE training_date=?)`, id, day).Scan(&locked); err != nil {
		return err
	}
	if locked {
		return errExerciseLocked
	}
	result, err := tx.Exec(`
        INSERT INTO training_sessions(training_date, exercise_id, duration_seconds)
        VALUES (?, ?, NULLIF(?, 0) * 60)
        ON CONFLICT(training_date) DO NOTHING`, day, id, minutes)
	if err != nil {
		return err
	}
	inserted, err := result.RowsAffected()
	if err != nil {
		return err
	}
	if inserted > 0 && minutes > 0 {
		// Freeze both catalog counts before a future edit can change the credit.
		_, err = tx.Exec(`
            INSERT INTO session_credits(session_id, skill_id, credited_seconds)
            SELECT s.id, link.skill_id, CAST(s.duration_seconds AS REAL)
                / (SELECT count(*) FROM skill_exercises WHERE exercise_id = s.exercise_id)
                / (SELECT count(*) FROM skill_exercises WHERE skill_id = link.skill_id)
            FROM training_sessions s
            JOIN skill_exercises link ON link.exercise_id = s.exercise_id
            WHERE s.training_date = ?`, day)
		if err != nil {
			return err
		}
	}
	return tx.Commit()
}

type plannedStudy struct {
	Title        string `json:"title"`
	Minutes      int    `json:"minutes"`
	Instructions string `json:"instructions"`
}

type progress struct {
	Date          string                  `json:"date"`
	Done          bool                    `json:"done"`
	History       []string                `json:"history"`
	HistoryTitles map[string]string       `json:"historyTitles"`
	Schedule      map[string]plannedStudy `json:"schedule"`
	XP            int                     `json:"xp"`
	Reward        int                     `json:"reward"`
	Minutes       int                     `json:"minutes"`
	SkillSeconds  map[string]float64      `json:"skillSeconds"`
}

func loadProgress(db *sql.DB, day string) (progress, error) {
	p := progress{
		Date: day, History: []string{}, HistoryTitles: map[string]string{},
		Schedule: map[string]plannedStudy{}, Reward: 100, SkillSeconds: map[string]float64{},
	}
	tx, err := db.Begin()
	if err != nil {
		return p, err
	}
	defer tx.Rollback()
	rows, err := tx.Query(`SELECT s.training_date, COALESCE(s.duration_seconds,0)/60, e.name
 FROM training_sessions s JOIN exercises e ON e.id=s.exercise_id ORDER BY s.training_date`)
	if err != nil {
		return p, err
	}
	defer rows.Close()
	for rows.Next() {
		var date, title string
		var minutes int
		if err := rows.Scan(&date, &minutes, &title); err != nil {
			return p, err
		}
		p.History = append(p.History, date)
		p.HistoryTitles[date] = title
		p.Done = p.Done || date == day
		p.Minutes += minutes
	}
	if err := rows.Err(); err != nil {
		return p, err
	}
	p.XP = len(p.History) * p.Reward
	studies, err := tx.Query(`SELECT s.study_date, e.name, e.estimated_minutes, e.description
 FROM study_schedule s JOIN exercises e ON e.id=s.exercise_id`)
	if err != nil {
		return p, err
	}
	defer studies.Close()
	for studies.Next() {
		var date string
		var study plannedStudy
		if err := studies.Scan(&date, &study.Title, &study.Minutes, &study.Instructions); err != nil {
			return p, err
		}
		p.Schedule[date] = study
	}
	if err := studies.Err(); err != nil {
		return p, err
	}
	credits, err := tx.Query(`
        SELECT CASE WHEN skills.legacy_name IS NOT NULL AND
                NOT EXISTS (SELECT 1 FROM skills curated WHERE curated.name=skills.legacy_name)
                THEN skills.legacy_name ELSE skills.name END, sum(c.credited_seconds)
        FROM session_credits c JOIN skills ON skills.id = c.skill_id
        GROUP BY skills.id`)
	if err != nil {
		return p, err
	}
	defer credits.Close()
	for credits.Next() {
		var skill string
		var seconds float64
		if err := credits.Scan(&skill, &seconds); err != nil {
			return p, err
		}
		p.SkillSeconds[skill] = seconds
	}
	if err := credits.Err(); err != nil {
		return p, err
	}
	return p, tx.Commit()
}
