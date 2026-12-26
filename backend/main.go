package main

import (
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"time"
)

func api(dir string, today func() string, links catalog) http.Handler {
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
				Minutes int `json:"minutes"`
			}
			if err != nil || len(body) > 0 && (json.Unmarshal(body, &input) != nil || input.Minutes < 1 || input.Minutes > 1440) {
				http.Error(w, "Informe de 1 a 1440 minutos", 400)
				return
			}
			if err := saveDay(dir, day, links.practice(cylinders, input.Minutes)); err != nil {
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
		minutes := 0
		skillSeconds := map[string]float64{}
		done := false
		for _, entry := range days {
			if _, err := time.Parse(time.DateOnly, entry.Name()); err == nil && entry.IsDir() {
				s, err := readDay(dir, entry.Name())
				if err != nil {
					http.Error(w, "Falha ao carregar o treino", 500)
					return
				}
				minutes += s.Minutes
				for skill, seconds := range s.SkillSeconds {
					skillSeconds[skill] += seconds
				}
				history = append(history, entry.Name())
				done = done || entry.Name() == day
			}
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		json.NewEncoder(w).Encode(map[string]any{
			"date": day, "done": done, "xp": len(history) * reward, "history": history, "reward": reward,
			"minutes": minutes, "skillSeconds": skillSeconds,
		})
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
	mux.Handle("/api/", api(dir, func() string { return time.Now().Format(time.DateOnly) }, exercises))
	mux.Handle("/", http.FileServer(http.Dir("../mobile/dist")))
	server := http.Server{Addr: "127.0.0.1:8787", Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Print("Forge em http://127.0.0.1:8787")
	log.Fatal(server.ListenAndServe())
}
