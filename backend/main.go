package main

import (
	"database/sql"
	"encoding/json"
	"errors"
	"flag"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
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
			} else if errors.Is(err, errExerciseLocked) {
				http.Error(w, err.Error(), http.StatusConflict)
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
	catalogRoutes(mux, db)
	mux.HandleFunc("GET /api/today", mission)
	mux.HandleFunc("PUT /api/days/{date}", mission)
	return mux
}

func main() {
	if err := run(); err != nil {
		log.Fatal(err)
	}
}

func run() error {
	database := flag.String("database", "data/forge.db", "arquivo SQLite")
	seed := flag.String("seed", "", "script SQL do catálogo")
	check := flag.Bool("check-seed", false, "validar o seed em um banco temporário")
	flag.Parse()
	if *check {
		if *seed == "" {
			return errors.New("informe -seed")
		}
		dir, err := os.MkdirTemp("", "forge-seed-*")
		if err != nil {
			return err
		}
		defer os.RemoveAll(dir)
		*database = filepath.Join(dir, "forge.db")
	}
	dir := filepath.Dir(*database)
	if err := os.MkdirAll(dir, 0700); err != nil {
		return err
	}
	db, err := openDatabase(*database)
	if err != nil {
		return err
	}
	defer db.Close()
	if *seed != "" {
		script, err := os.ReadFile(*seed)
		if err != nil {
			return err
		}
		if err = runSeed(db, string(script), !*check); err != nil {
			return err
		}
		log.Print("Seed validado em duas aplicações")
		return nil
	}
	mux := http.NewServeMux()
	mux.Handle("/api/", api(db, func() string { return time.Now().Format(time.DateOnly) }))
	mux.Handle("/", http.FileServer(http.Dir("../mobile/dist")))
	server := http.Server{Addr: "127.0.0.1:8787", Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Print("Forge em http://127.0.0.1:8787")
	return server.ListenAndServe()
}
