package main

import (
	"database/sql"
	"encoding/json"
	"maps"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"
)

func testDatabase(t *testing.T, dir string) *sql.DB {
	t.Helper()
	db, err := openDatabase(filepath.Join(dir, "forge.db"))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { db.Close() })
	return db
}

func TestDailyMission(t *testing.T) {
	dir := t.TempDir()
	day := "2026-12-25"
	request := func(method, path string, status, historyCount int, done bool) {
		t.Helper()
		// Reopen the file to verify persistence across restarts.
		w := httptest.NewRecorder()
		req := httptest.NewRequest(method, path, nil)
		req.Header.Set("Content-Type", "application/json")
		db, err := openDatabase(filepath.Join(dir, "forge.db"))
		if err != nil {
			t.Fatal(err)
		}
		defer db.Close()
		api(db, func() string { return day }).ServeHTTP(w, req)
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
		if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Date != day || state.XP != 0 || state.Done != done || state.Reward != 0 {
			t.Fatalf("unexpected state: %s", w.Body)
		}
		if state.History == nil || len(state.History) != historyCount || (done && state.History[len(state.History)-1] != day) {
			t.Fatalf("unexpected history: %s", w.Body)
		}
	}
	request("GET", "/api/today", 200, 0, false)
	request("PUT", "/api/days/"+day, 200, 1, true)
	request("PUT", "/api/days/"+day, 200, 1, true)
	request("GET", "/api/today", 200, 1, true)
	day = "2026-12-26"
	request("PUT", "/api/days/2026-12-25", 409, 0, false)
	request("GET", "/api/today", 200, 1, false)
	request("PUT", "/api/days/"+day, 200, 2, true)
}

func TestScheduledMission(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	day := "2026-12-31"
	handler := api(db, func() string { return day })
	request := func(method, path, body string) progress {
		t.Helper()
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, httptest.NewRequest(method, path, strings.NewReader(body)))
		if w.Code != 200 {
			t.Fatalf("%s: %d %s", path, w.Code, w.Body)
		}
		var state progress
		if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil {
			t.Fatal(err)
		}
		return state
	}
	before := request("GET", "/api/today", "")
	if before.Schedule["2027-01-04"].Title != "Observação e contorno" || len(before.Schedule) != 36 {
		t.Fatalf("esperava 36 sessões com início da etapa principal em 4 de janeiro, recebi %d", len(before.Schedule))
	}
	warmups := []string{"Silhueta de um objeto", "Curvas de uma folha", "Proporção de uma xícara", "Luz e sombra em dois valores"}
	start := time.Date(2026, time.December, 31, 0, 0, 0, 0, time.UTC)
	for offset := range 36 {
		date := start.AddDate(0, 0, offset)
		study, scheduled := before.Schedule[date.Format(time.DateOnly)]
		weekend := date.Weekday() == time.Saturday || date.Weekday() == time.Sunday
		if !scheduled || study.Title == "" || study.Instructions == "" || (weekend && study.Minutes != 10) {
			t.Fatalf("cronograma incorreto em %s: %+v", date.Format(time.DateOnly), study)
		}
		if offset < len(warmups) && (study.Minutes != 10 || study.Title != warmups[offset]) {
			t.Fatalf("aquecimento incorreto em %s: %+v", date.Format(time.DateOnly), study)
		}
	}
	if state := request("PUT", "/api/days/"+day, `{"minutes":12}`); state.TodayMission != before.Schedule[day].ID || !state.ReviewPending || state.Reward != 20 {
		t.Fatalf("aquecimento não disponível como missão diária: %+v", state)
	}
	day = "2027-01-04"

	if state := request("PUT", "/api/days/"+day, `{"minutes":45}`); state.XP != 95 || state.Minutes != 57 {
		t.Fatalf("treino inválido: %+v", state)
	}
	if state := request("PUT", "/api/days/"+day, `{"exerciseId":"cilindros","minutes":60}`); state.HistoryTitles[day] != "Observação e contorno" || state.Minutes != 57 {
		t.Fatalf("primeiro treino sobrescrito: %+v", state)
	}
	day = "2027-01-06"
	study := before.Schedule[day]
	if study.Minutes < 10 || study.Minutes > 20 {
		t.Fatalf("duração da revisão curta inesperada: %+v", study)
	}
	if state := request("PUT", "/api/days/"+day, `{"minutes":12}`); state.HistoryTitles[day] != study.Title || state.XP != 115 || state.Minutes != 69 {
		t.Fatalf("prática curta registrada incorretamente: %+v", state)
	}
	day = "2027-01-10"
	if state := request("PUT", "/api/days/"+day, `{"minutes":12}`); state.HistoryTitles[day] != "Limite da sombra" || state.XP != 135 || state.Minutes != 81 {
		t.Fatalf("prática de domingo registrada incorretamente: %+v", state)
	}
	day = "2027-02-04"
	if state := request("PUT", "/api/days/"+day, ""); state.HistoryTitles[day] != "Revisão e transferência" || state.XP != 135 || state.Minutes != 81 {
		t.Fatalf("revisão registrada incorretamente: %+v", state)
	}
}

func TestPracticeCredits(t *testing.T) {
	dir := t.TempDir()
	day := "2026-12-25"
	db := testDatabase(t, dir)
	request := func(body string, status int) {
		t.Helper()
		w := httptest.NewRecorder()
		api(db, func() string { return day }).ServeHTTP(w, httptest.NewRequest("PUT", "/api/days/"+day, strings.NewReader(body)))
		if w.Code != status {
			t.Fatalf("%s: %d %s", body, w.Code, w.Body)
		}
	}
	for _, body := range []string{`{}`, `{"minutes":0}`, `{"minutes":-1}`, `{"minutes":1.5}`, `{"minutes":1441}`, `{"minutes":1}{}`} {
		request(body, 400)
	}
	request(`{"minutes":60}`, 200)
	if _, err := db.Exec(`INSERT INTO exercises(id,topic_id,name) VALUES ('caixas','desenho','Caixas'),('elipses','desenho','Elipses');
 INSERT INTO skill_exercises(exercise_id,skill_id) VALUES ('caixas',3),('caixas',2),('elipses',3)`); err != nil {
		t.Fatal(err)
	}
	request(`{"minutes":90}`, 200)
	day = "2026-12-26"
	request(`{"minutes":60}`, 200)
	if _, err := db.Exec("DELETE FROM skill_exercises WHERE exercise_id='elipses'"); err != nil {
		t.Fatal(err)
	}
	w := httptest.NewRecorder()
	api(db, func() string { return day }).ServeHTTP(w, httptest.NewRequest("GET", "/api/today", nil))
	var state struct {
		Minutes      int
		SkillSeconds map[string]float64
		XP           int
	}
	want := map[string]float64{"Coordenação motora": 2400, "Perspectiva": 2400, "Percepção espacial": 2400}
	if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Minutes != 120 || state.XP != 200 || !maps.Equal(state.SkillSeconds, want) {
		t.Fatalf("unexpected credits: %s", w.Body)
	}
}

func TestConcurrentPractice(t *testing.T) {
	handler := api(testDatabase(t, t.TempDir()), func() string { return "2026-12-25" })
	var wg sync.WaitGroup
	for range 8 {
		wg.Add(1)
		go func() {
			defer wg.Done()
			w := httptest.NewRecorder()
			handler.ServeHTTP(w, httptest.NewRequest("PUT", "/api/days/2026-12-25", strings.NewReader(`{"minutes":15}`)))
			var state struct{ Minutes, XP int }
			if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Minutes != 15 || state.XP != 25 {
				t.Errorf("unexpected state: %s", w.Body)
			}
		}()
	}
	wg.Wait()
}

func TestFreshDatabaseIgnoresTestHistory(t *testing.T) {
	dir := t.TempDir()
	if err := os.MkdirAll(filepath.Join(dir, "days", "2026-12-24"), 0700); err != nil {
		t.Fatal(err)
	}
	w := httptest.NewRecorder()
	api(testDatabase(t, dir), func() string { return "2026-12-25" }).ServeHTTP(w, httptest.NewRequest("GET", "/api/today", nil))
	var state struct {
		XP      int
		History []string
	}
	if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.XP != 0 || len(state.History) != 0 {
		t.Fatalf("esperado banco sem histórico de teste: %s", w.Body)
	}
}

func TestPracticeAcrossTopics(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	if _, err := db.Exec("INSERT INTO exercises(id, topic_id, name) VALUES ('lost','missing','Invalid')"); err == nil {
		t.Fatal("accepted missing topic")
	}
	if _, err := db.Exec(`
 INSERT INTO exercises(id, topic_id, name) VALUES ('leitura','linguas','Leitura');
 INSERT INTO skills(id,name) VALUES (4,'Vocabulário');
 INSERT INTO skill_exercises(exercise_id,skill_id) VALUES ('leitura',4);`); err != nil {
		t.Fatal(err)
	}
	day := "2026-12-25"
	handler := api(db, func() string { return day })
	put := func(body string, status int) progress {
		t.Helper()
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, httptest.NewRequest("PUT", "/api/days/"+day, strings.NewReader(body)))
		if w.Code != status {
			t.Fatalf("got %d %s", w.Code, w.Body)
		}
		var state progress
		if status == 200 {
			if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil {
				t.Fatal(err)
			}
		}
		return state
	}
	put(`{"exerciseId":"inexistente","minutes":10}`, 400)
	put(`{"minutes":60}`, 200)
	day = "2026-12-26"
	state := put(`{"exerciseId":"leitura","minutes":15}`, 200)
	if state.Minutes != 75 || state.XP != 125 || state.SkillSeconds["Vocabulário"] != 900 || state.SkillSeconds["Perspectiva"] != 1200 {
		t.Fatalf("unexpected totals: %+v", state)
	}
	var topic string
	if err := db.QueryRow(`SELECT t.name FROM training_sessions s
 JOIN exercises e ON e.id=s.exercise_id JOIN topics t ON t.id=e.topic_id WHERE s.training_date=?`, day).Scan(&topic); err != nil || topic != "Línguas" {
		t.Fatalf("topic %q: %v", topic, err)
	}
}

func TestCreditFailureRollsBackSession(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	if _, err := db.Exec(`CREATE TRIGGER reject_credit BEFORE INSERT ON session_credits
 BEGIN SELECT RAISE(ABORT,'credit failed'); END`); err != nil {
		t.Fatal(err)
	}
	handler := api(db, func() string { return "2026-12-25" })
	w := httptest.NewRecorder()
	handler.ServeHTTP(w, httptest.NewRequest("PUT", "/api/days/2026-12-25", strings.NewReader(`{"minutes":10}`)))
	if w.Code != 500 {
		t.Fatalf("status %d", w.Code)
	}
	w = httptest.NewRecorder()
	handler.ServeHTTP(w, httptest.NewRequest("GET", "/api/today", nil))
	var state progress
	if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || state.Done || state.XP != 0 || state.Minutes != 0 {
		t.Fatalf("partial write: %s", w.Body)
	}
}
