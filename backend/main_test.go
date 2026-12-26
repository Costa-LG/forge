package main

import (
	"encoding/json"
	"maps"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
)

func TestDailyMission(t *testing.T) {
	dir := t.TempDir()
	day := "2026-12-25"
	request := func(method, path string, status, xp int, done bool) {
		t.Helper()
		// Recreate the handler to check persistence between sessions.
		w := httptest.NewRecorder()
		req := httptest.NewRequest(method, path, nil)
		req.Header.Set("Content-Type", "application/json")
		api(dir, func() string { return day }, exercises).ServeHTTP(w, req)
		if w.Code != status {
			t.Fatalf("%s %s: %d %s", method, path, w.Code, w.Body)
		}
		if status != 200 {
			return
		}
		var state struct {
			Date    string
			XP      int
			Done    bool
			Reward  int
			History []string
		}
		if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Date != day || state.XP != xp || state.Done != done || state.Reward != 100 {
			t.Fatalf("unexpected state: %s", w.Body)
		}
		if state.History == nil || len(state.History)*100 != xp || (done && state.History[len(state.History)-1] != day) {
			t.Fatalf("unexpected history: %s", w.Body)
		}
	}
	request("GET", "/api/today", 200, 0, false)
	request("PUT", "/api/days/"+day, 200, 100, true)
	request("PUT", "/api/days/"+day, 200, 100, true)
	request("GET", "/api/today", 200, 100, true)
	day = "2026-12-26"
	request("PUT", "/api/days/2026-12-25", 409, 0, false)
	request("GET", "/api/today", 200, 100, false)
	request("PUT", "/api/days/"+day, 200, 200, true)
}

func TestPracticeCredits(t *testing.T) {
	dir := t.TempDir()
	day := "2026-12-25"
	links := catalog{cylinders: exercises[cylinders]}
	request := func(body string, status int) {
		t.Helper()
		w := httptest.NewRecorder()
		api(dir, func() string { return day }, links).ServeHTTP(w, httptest.NewRequest("PUT", "/api/days/"+day, strings.NewReader(body)))
		if w.Code != status {
			t.Fatalf("%s: %d %s", body, w.Code, w.Body)
		}
	}
	for _, body := range []string{`{}`, `{"minutes":0}`, `{"minutes":-1}`, `{"minutes":1.5}`, `{"minutes":1441}`, `{"minutes":1}{}`} {
		request(body, 400)
	}
	request(`{"minutes":60}`, 200)
	links["caixas"] = map[string]bool{"Coordenação motora": true, "Percepção espacial": true}
	links["elipses"] = map[string]bool{"Coordenação motora": true}
	request(`{"minutes":90}`, 200)
	day = "2026-12-26"
	request(`{"minutes":60}`, 200)
	delete(links, "elipses")
	w := httptest.NewRecorder()
	api(dir, func() string { return day }, links).ServeHTTP(w, httptest.NewRequest("GET", "/api/today", nil))
	var state struct {
		Minutes      int
		SkillSeconds map[string]float64
		XP           int
	}
	want := map[string]float64{"Coordenação motora": 1600, "Perspectiva": 2400, "Percepção espacial": 1800}
	if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Minutes != 120 || state.XP != 200 || !maps.Equal(state.SkillSeconds, want) {
		t.Fatalf("unexpected credits: %s", w.Body)
	}
}

func TestConcurrentPracticeWithLegacyDay(t *testing.T) {
	dir := t.TempDir()
	if err := os.Mkdir(filepath.Join(dir, "2026-12-24"), 0700); err != nil {
		t.Fatal(err)
	}
	handler := api(dir, func() string { return "2026-12-25" }, exercises)
	var wg sync.WaitGroup
	for range 8 {
		wg.Add(1)
		go func() {
			defer wg.Done()
			w := httptest.NewRecorder()
			handler.ServeHTTP(w, httptest.NewRequest("PUT", "/api/days/2026-12-25", strings.NewReader(`{"minutes":15}`)))
			var state struct{ Minutes, XP int }
			if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Minutes != 15 || state.XP != 200 {
				t.Errorf("unexpected state: %s", w.Body)
			}
		}()
	}
	wg.Wait()
}
