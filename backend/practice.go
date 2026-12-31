package main

import (
	"database/sql"
	_ "embed"
	"errors"
	"fmt"
	"net/url"
	"path/filepath"
	"time"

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

//go:embed study_weekends.sql
var studyWeekendsSchema string

//go:embed study_warmups.sql
var studyWarmupsSchema string

//go:embed rpg.sql
var rpgSchema string

//go:embed drawing_links.sql
var drawingLinks string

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
		fallthrough
	case 7:
		if _, err := tx.Exec(rpgSchema + drawingLinks); err != nil {
			return err
		}
		fallthrough
	case 8:
		if _, err := tx.Exec(studyWeekendsSchema); err != nil {
			return err
		}
		fallthrough
	case 9:
		if _, err := tx.Exec(reviewSchema); err != nil {
			return err
		}
		fallthrough
	case 10:
		if _, err := tx.Exec(studyWarmupsSchema + drawingLinks); err != nil {
			return err
		}
	case 11:
	default:
		return fmt.Errorf("versão desconhecida do banco: %d", version)
	}
	return tx.Commit()
}

var errExerciseLocked = errors.New("conclua os pré-requisitos do exercício")

var errMasteryUnavailable = errors.New("informe a duração de uma missão com Desafio de Maestria")

func saveDay(db *sql.DB, day, exercise string, minutes int, mastery string) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var id string
	var hasChallenge bool
	if err := tx.QueryRow(`SELECT id, mastery_criterion IS NOT NULL FROM exercises WHERE archived=0 AND id=COALESCE(
 NULLIF(?, ''), (SELECT exercise_id FROM study_schedule WHERE study_date=?), 'cilindros')`, exercise, day).Scan(&id, &hasChallenge); err != nil {
		return err
	}
	var locked bool
	if err := tx.QueryRow(`SELECT count(*)>0 AND max(p.available)=0
 FROM subject_exercises e JOIN subjects s ON s.id=e.subject_id
 JOIN curricula c ON c.id=s.curriculum_id JOIN subject_access p ON p.id=s.id
 WHERE e.exercise_id=? AND c.kind='forge' AND c.archived=0
 AND NOT EXISTS(SELECT 1 FROM study_schedule WHERE exercise_id=? AND study_date=?)
 AND NOT EXISTS(SELECT 1 FROM session_reviews r JOIN training_sessions s ON s.id=r.session_id
                WHERE r.next_date=? AND s.exercise_id=?)
 AND NOT EXISTS(SELECT 1 FROM training_sessions WHERE training_date=?)`, id, id, day, day, id, day).Scan(&locked); err != nil {
		return err
	}
	if locked {
		return errExerciseLocked
	}
	if mastery != "" && (!hasChallenge || minutes == 0) {
		return errMasteryUnavailable
	}
	result, err := tx.Exec(`
        INSERT INTO training_sessions(training_date, exercise_id, duration_seconds, mastery_result)
        VALUES (?, ?, NULLIF(?, 0) * 60, NULLIF(?, ''))
        ON CONFLICT(training_date) DO NOTHING`, day, id, minutes, mastery)
	if err != nil {
		return err
	}
	inserted, err := result.RowsAffected()
	if err != nil {
		return err
	}
	if inserted > 0 && minutes > 0 {
		// Preserve the allocation even if catalog links change later.
		_, err = tx.Exec(`
            INSERT INTO session_credits(session_id, skill_id, credited_seconds)
            SELECT s.id, link.skill_id, CAST(s.duration_seconds AS REAL)
                / (SELECT count(*) FROM skill_exercises WHERE exercise_id = s.exercise_id)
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
	ID           string `json:"id"`
	Title        string `json:"title"`
	Minutes      int    `json:"minutes"`
	Instructions string `json:"instructions"`
	Criterion    string `json:"criterion,omitempty"`
}

type progress struct {
	ReviewPending bool                       `json:"reviewPending,omitempty"`
	Reviews       map[string]sessionReview   `json:"reviews,omitempty"`
	ReviewPlan    map[string]suggestedReview `json:"reviewPlan,omitempty"`
	Date          string                     `json:"date"`
	Done          bool                       `json:"done"`
	History       []string                   `json:"history"`
	HistoryTitles map[string]string          `json:"historyTitles"`
	HistoryXP     map[string]float64         `json:"historyXP"`
	Schedule      map[string]plannedStudy    `json:"schedule"`
	TodayMission  string                     `json:"todayMission,omitempty"`
	XP            float64                    `json:"xp"`
	Reward        float64                    `json:"reward"`
	Minutes       int                        `json:"minutes"`
	Streak        int                        `json:"streak"`
	SkillSeconds  map[string]float64         `json:"skillSeconds"`
	RPG           rpgProgress                `json:"rpg"`
}

func loadProgress(db *sql.DB, day string) (progress, error) {
	p := progress{
		Date: day, History: []string{}, HistoryTitles: map[string]string{},
		HistoryXP: map[string]float64{}, Schedule: map[string]plannedStudy{}, SkillSeconds: map[string]float64{},
	}
	tx, err := db.Begin()
	if err != nil {
		return p, err
	}
	defer tx.Rollback()
	rows, err := tx.Query(`SELECT s.training_date, COALESCE(s.duration_seconds,0), e.name, e.id
 FROM training_sessions s JOIN exercises e ON e.id=s.exercise_id ORDER BY s.training_date`)
	if err != nil {
		return p, err
	}
	defer rows.Close()
	var totalSeconds, todaySeconds int
	for rows.Next() {
		var date, title, id string
		var seconds int
		if err := rows.Scan(&date, &seconds, &title, &id); err != nil {
			return p, err
		}
		p.History = append(p.History, date)
		p.HistoryTitles[date] = title
		p.HistoryXP[date] = float64(seconds) / 36
		totalSeconds += seconds
		if date == day {
			p.Done = true
			p.TodayMission = id
			todaySeconds = seconds
		}
	}
	if err := rows.Err(); err != nil {
		return p, err
	}
	p.Minutes = totalSeconds / 60
	p.Streak = practiceStreak(day, p.HistoryXP)
	p.Reward = p.HistoryXP[day]
	studies, err := tx.Query(`SELECT s.study_date, e.id, e.name, e.estimated_minutes, e.description, COALESCE(e.mastery_criterion,'')
 FROM study_schedule s JOIN exercises e ON e.id=s.exercise_id`)
	if err != nil {
		return p, err
	}
	defer studies.Close()
	for studies.Next() {
		var date string
		var study plannedStudy
		if err := studies.Scan(&date, &study.ID, &study.Title, &study.Minutes, &study.Instructions, &study.Criterion); err != nil {
			return p, err
		}
		p.Schedule[date] = study
	}
	if err := studies.Err(); err != nil {
		return p, err
	}
	if err := p.loadRPG(tx, totalSeconds, todaySeconds); err != nil {
		return p, err
	}
	if err := p.loadReviews(tx); err != nil {
		return p, err
	}
	return p, tx.Commit()
}

func practiceStreak(day string, history map[string]float64) int {
	date, err := time.Parse(time.DateOnly, day)
	if err != nil {
		return 0
	}
	if _, ok := history[day]; !ok {
		date = date.AddDate(0, 0, -1)
	}
	count := 0
	for {
		if _, ok := history[date.Format(time.DateOnly)]; !ok {
			return count
		}
		count++
		date = date.AddDate(0, 0, -1)
	}
}
