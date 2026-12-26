package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"
)

func api(dir string, today func() string) http.Handler {
	mux := http.NewServeMux()
	mission := func(w http.ResponseWriter, r *http.Request) {
		day := today()
		if r.Method == http.MethodPut {
			if r.PathValue("date") != day {
				http.Error(w, "Dia encerrado", http.StatusConflict)
				return
			}
			// A directory per day makes retries and simultaneous taps idempotent.
			if err := os.MkdirAll(filepath.Join(dir, day), 0700); err != nil {
				http.Error(w, "Falha ao registrar o treino", 500)
				return
			}
		}
		days, err := os.ReadDir(dir)
		if err != nil {
			http.Error(w, "Falha ao carregar o histórico", 500)
			return
		}
		const reward = 100
		history := make([]string, 0, len(days))
		done := false
		for _, entry := range days {
			if _, err := time.Parse(time.DateOnly, entry.Name()); err == nil && entry.IsDir() {
				history = append(history, entry.Name())
				done = done || entry.Name() == day
			}
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		json.NewEncoder(w).Encode(map[string]any{"date": day, "done": done, "xp": len(history) * reward, "history": history, "reward": reward})
	}
	mux.HandleFunc("GET /api/today", mission)
	mux.HandleFunc("PUT /api/days/{date}", mission)
	return mux
}

func main() {
	const dir = "data/days"
	if err := os.MkdirAll(dir, 0700); err != nil {
		log.Fatal(err)
	}
	mux := http.NewServeMux()
	mux.Handle("/api/", api(dir, func() string { return time.Now().Format(time.DateOnly) }))
	mux.Handle("/", http.FileServer(http.Dir("../mobile/dist")))
	server := http.Server{Addr: "127.0.0.1:8787", Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Print("Forge em http://127.0.0.1:8787")
	log.Fatal(server.ListenAndServe())
}
