package main

import (
	"database/sql"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"
	"os"
	"time"
)

func api(db *sql.DB, today func() string) http.Handler {
	mux := http.NewServeMux()
	mission := func(w http.ResponseWriter, r *http.Request) {
		day := today()
		if r.Method == http.MethodPut {
			if r.PathValue("date") != day {
				http.Error(w, "Dia encerrado", http.StatusConflict)
				return
			}
			body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1024))
			var input struct {
				Minutes    int    `json:"minutes"`
				ExerciseID string `json:"exerciseId"`
			}
			if err != nil || len(body) > 0 && (json.Unmarshal(body, &input) != nil || input.Minutes < 1 || input.Minutes > 1440) {
				http.Error(w, "Informe de 1 a 1440 minutos", 400)
				return
			}
			if input.ExerciseID == "" {
				input.ExerciseID = "cilindros"
			}
			if err := saveDay(db, day, input.ExerciseID, input.Minutes); errors.Is(err, sql.ErrNoRows) {
				http.Error(w, "Exercício desconhecido", 400)
				return
			} else if err != nil {
				http.Error(w, "Falha ao registrar o treino", 500)
				return
			}
		}
		state, err := loadProgress(db, day)
		if err != nil {
			http.Error(w, "Falha ao carregar o histórico", 500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		json.NewEncoder(w).Encode(state)
	}
	mux.HandleFunc("GET /api/today", mission)
	mux.HandleFunc("PUT /api/days/{date}", mission)
	return mux
}

func main() {
	const dir = "data"
	if err := os.MkdirAll(dir, 0700); err != nil {
		log.Fatal(err)
	}
	db, err := openDatabase("data/forge.db")
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()
	mux := http.NewServeMux()
	mux.Handle("/api/", api(db, func() string { return time.Now().Format(time.DateOnly) }))
	mux.Handle("/", http.FileServer(http.Dir("../mobile/dist")))
	server := http.Server{Addr: "127.0.0.1:8787", Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Print("Forge em http://127.0.0.1:8787")
	log.Fatal(server.ListenAndServe())
}
