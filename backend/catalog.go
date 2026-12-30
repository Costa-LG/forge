package main

import (
	"database/sql"
	_ "embed"
	"net/http"
)

//go:embed flow.sql
var flowQuery string

func catalogRoutes(mux *http.ServeMux, db *sql.DB) {
	mux.HandleFunc("GET /api/curricula", func(w http.ResponseWriter, r *http.Request) {
		var body string
		if err := db.QueryRowContext(r.Context(), flowQuery).Scan(&body); err != nil {
			http.Error(w, "Falha ao consultar grades", 500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		w.Write([]byte(body))
	})
	const available = ` FROM subjects s JOIN subject_access p ON p.id=s.id JOIN curricula c ON c.id=s.curriculum_id WHERE s.id=? AND c.kind='forge' AND c.archived=0 AND p.available`
	record := func(query string, activity bool) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			id := r.PathValue("id")
			args := []any{id}
			if activity {
				args = []any{r.PathValue("exercise"), id, r.PathValue("exercise")}
			}
			result, err := db.ExecContext(r.Context(), query, args...)
			if err != nil {
				http.Error(w, "Falha ao registrar conclusão", 500)
				return
			}
			n, err := result.RowsAffected()
			if err != nil {
				http.Error(w, "Falha ao conferir conclusão", 500)
				return
			}
			if n == 0 {
				http.Error(w, "Disciplina ou atividade indisponível", 409)
				return
			}
			w.WriteHeader(http.StatusNoContent)
		}
	}
	mux.HandleFunc("PUT /api/subjects/{id}/exercises/{exercise}", record(`INSERT INTO completed_activities(subject_id,exercise_id) SELECT s.id,?`+available+`
 AND EXISTS(SELECT 1 FROM subject_exercises JOIN exercises ON exercises.id=exercise_id
 WHERE subject_id=s.id AND exercise_id=? AND archived=0)
 ON CONFLICT(subject_id,exercise_id) DO UPDATE SET exercise_id=excluded.exercise_id`, true))
	mux.HandleFunc("PUT /api/subjects/{id}/approval", record(`INSERT INTO assessment_passes(subject_id,criterion) SELECT s.id,s.assessment`+available+`
 AND s.assessment IS NOT NULL ON CONFLICT(subject_id) DO UPDATE SET criterion=excluded.criterion`, false))
}
