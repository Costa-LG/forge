package main

import (
	"database/sql"
	_ "embed"
	"errors"
)

//go:embed review.sql
var reviewSchema string

var errReviewUnavailable = errors.New("conclua uma revisão curta do calendário antes de avaliar")

type reviewInput struct {
	Difficulty *int   `json:"difficulty"`
	Result     string `json:"result"`
	Skip       bool   `json:"skip"`
}

func (input reviewInput) valid() bool {
	if input.Skip {
		return input.Difficulty == nil && input.Result == ""
	}
	return input.Difficulty != nil && *input.Difficulty >= 1 && *input.Difficulty <= 5 &&
		(input.Result == "without_help" || input.Result == "with_help" || input.Result == "not_yet")
}

type sessionReview struct {
	Difficulty int    `json:"difficulty,omitempty"`
	Result     string `json:"result,omitempty"`
	NextDate   string `json:"nextDate,omitempty"`
}

type suggestedReview struct {
	plannedStudy
	Mode string `json:"mode"`
}

const reviewableSession = `
 e.topic_id='desenho' AND e.estimated_minutes=10 AND (
    EXISTS (SELECT 1 FROM study_schedule p WHERE p.study_date=s.training_date AND p.exercise_id=s.exercise_id)
    OR EXISTS (SELECT 1 FROM session_reviews r JOIN training_sessions source ON source.id=r.session_id
               WHERE r.next_date=s.training_date AND source.exercise_id=s.exercise_id)
 )`

func saveReview(db *sql.DB, day string, input reviewInput) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()

	var id int
	var exercise string
	var answered bool
	err = tx.QueryRow(`SELECT s.id, s.exercise_id, r.session_id IS NOT NULL
 FROM training_sessions s JOIN exercises e ON e.id=s.exercise_id
 LEFT JOIN session_reviews r ON r.session_id=s.id
 WHERE s.training_date=? AND (`+reviewableSession+` OR r.session_id IS NOT NULL)`, day).Scan(&id, &exercise, &answered)
	if errors.Is(err, sql.ErrNoRows) {
		return errReviewUnavailable
	}
	if err != nil {
		return err
	}
	if answered {
		return tx.Commit()
	}

	var next sql.NullString
	var minDays, maxDays int
	if input.Result == "with_help" || input.Result == "not_yet" {
		minDays, maxDays = 2, 7
	} else if input.Result == "without_help" && *input.Difficulty >= 4 {
		var confirmed bool
		err = tx.QueryRow(`SELECT COALESCE((
 SELECT r.result='without_help' AND s.training_date <= date(?, '-2 days')
 FROM session_reviews r JOIN training_sessions s ON s.id=r.session_id
 WHERE s.exercise_id=? AND s.training_date<? AND r.result IS NOT NULL
 ORDER BY s.training_date DESC LIMIT 1
 ), 0)`, day, exercise, day).Scan(&confirmed)
		if err != nil {
			return err
		}
		if confirmed {
			minDays, maxDays = 7, 14
		}
	}
	if minDays > 0 {
		err = tx.QueryRow(`SELECT min(p.study_date)
 FROM study_schedule p JOIN exercises e ON e.id=p.exercise_id
 WHERE p.study_date BETWEEN date(?, '+' || ? || ' days') AND date(?, '+' || ? || ' days')
 AND e.topic_id='desenho' AND e.estimated_minutes=10 AND p.exercise_id<>? AND e.mastery_criterion IS NULL AND e.archived=0
 AND NOT EXISTS (SELECT 1 FROM session_reviews r WHERE r.next_date=p.study_date)
 AND NOT EXISTS (SELECT 1 FROM training_sessions s WHERE s.training_date=p.study_date)`,
			day, minDays, day, maxDays, exercise).Scan(&next)
		if err != nil {
			return err
		}
	}
	_, err = tx.Exec(`INSERT INTO session_reviews(session_id, difficulty, result, next_date)
 VALUES (?, ?, NULLIF(?, ''), ?)`, id, input.Difficulty, input.Result, next)
	if err != nil {
		return err
	}
	return tx.Commit()
}

func (p *progress) loadReviews(tx *sql.Tx) error {
	if p.Done {
		if err := tx.QueryRow(`SELECT EXISTS (
 SELECT 1 FROM training_sessions s JOIN exercises e ON e.id=s.exercise_id
 WHERE s.training_date=? AND `+reviewableSession+`
 AND NOT EXISTS (SELECT 1 FROM session_reviews r WHERE r.session_id=s.id)
 )`, p.Date).Scan(&p.ReviewPending); err != nil {
			return err
		}
	}
	rows, err := tx.Query(`SELECT s.training_date, r.difficulty, r.result, COALESCE(r.next_date,''),
 e.id, e.name, COALESCE(e.description,''), COALESCE(e.mastery_criterion,''), e.archived
 FROM session_reviews r JOIN training_sessions s ON s.id=r.session_id
 JOIN exercises e ON e.id=s.exercise_id WHERE r.difficulty IS NOT NULL`)
	if err != nil {
		return err
	}
	defer rows.Close()
	p.Reviews = map[string]sessionReview{}
	p.ReviewPlan = map[string]suggestedReview{}
	for rows.Next() {
		var date string
		var review sessionReview
		var study suggestedReview
		var archived bool
		if err := rows.Scan(&date, &review.Difficulty, &review.Result, &review.NextDate,
			&study.ID, &study.Title, &study.Instructions, &study.Criterion, &archived); err != nil {
			return err
		}
		p.Reviews[date] = review
		if review.NextDate != "" && !archived {
			study.Minutes = 10
			study.Mode = "retry"
			if review.Result == "without_help" {
				study.Mode = "vary"
			}
			p.ReviewPlan[review.NextDate] = study
		}
	}
	return rows.Err()
}
