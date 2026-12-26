package main

import (
	"database/sql"
	_ "embed"
	"fmt"
	"net/url"
	"path/filepath"

	_ "github.com/mattn/go-sqlite3"
)

//go:embed schema.sql
var schema string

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
	case 1:
		// Current schema. Never reapply the initial catalog.
	default:
		return fmt.Errorf("versão desconhecida do banco: %d", version)
	}
	return tx.Commit()
}

func saveDay(db *sql.DB, day, exercise string, minutes int) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var id string
	if err := tx.QueryRow("SELECT id FROM exercises WHERE id=?", exercise).Scan(&id); err != nil {
		return err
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

type progress struct {
	Date         string             `json:"date"`
	Done         bool               `json:"done"`
	History      []string           `json:"history"`
	XP           int                `json:"xp"`
	Reward       int                `json:"reward"`
	Minutes      int                `json:"minutes"`
	SkillSeconds map[string]float64 `json:"skillSeconds"`
}

func loadProgress(db *sql.DB, day string) (progress, error) {
	p := progress{Date: day, History: []string{}, Reward: 100, SkillSeconds: map[string]float64{}}
	tx, err := db.Begin()
	if err != nil {
		return p, err
	}
	defer tx.Rollback()
	rows, err := tx.Query("SELECT training_date, COALESCE(duration_seconds,0)/60 FROM training_sessions ORDER BY training_date")
	if err != nil {
		return p, err
	}
	defer rows.Close()
	for rows.Next() {
		var date string
		var minutes int
		if err := rows.Scan(&date, &minutes); err != nil {
			return p, err
		}
		p.History = append(p.History, date)
		p.Done = p.Done || date == day
		p.Minutes += minutes
	}
	if err := rows.Err(); err != nil {
		return p, err
	}
	p.XP = len(p.History) * p.Reward
	credits, err := tx.Query(`
        SELECT skills.name, sum(c.credited_seconds)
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
