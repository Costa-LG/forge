package main

import (
	"encoding/json"
	"math"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestRPGProgression(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	script, err := os.ReadFile("seeds/desenho.sql")
	if err != nil {
		t.Fatal(err)
	}
	if err := runSeed(db, string(script), true); err != nil {
		t.Fatal(err)
	}
	// The mission can belong to two disciplines of the same grade.
	if _, err := db.Exec(`INSERT INTO subject_exercises(subject_id,exercise_id,required)
 VALUES ('des-mapa-valores','plano-contorno',0)`); err != nil {
		t.Fatal(err)
	}
	day := "2027-01-04"
	handler := api(db, func() string { return day })
	request := func(method, body string) map[string]any {
		t.Helper()
		path := "/api/today"
		if method == "PUT" {
			path = "/api/days/" + day
		}
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, httptest.NewRequest(method, path, strings.NewReader(body)))
		var result map[string]any
		if w.Code != 200 || json.Unmarshal(w.Body.Bytes(), &result) != nil {
			t.Fatalf("unexpected response: %d %s", w.Code, w.Body)
		}
		return result
	}
	state := request("PUT", `{"minutes":60}`)
	rpg, ok := state["rpg"].(map[string]any)
	if !ok {
		t.Fatalf("faltam fichas RPG: %+v", state)
	}
	assertRank := func(value any, level int, xp float64) {
		t.Helper()
		card, ok := value.(map[string]any)
		if !ok || card["level"] != float64(level) || math.Abs(card["xp"].(float64)-xp) > 0.000001 {
			t.Fatalf("ficha inválida: %+v, esperado nível %d com %g XP", value, level, xp)
		}
	}
	assertRank(rpg["character"], 2, 100)
	if state["reward"] != float64(100) || len(rpg["levelUps"].([]any)) != 8 {
		t.Fatalf("recompensa ou níveis de hoje ausentes: %v", rpg["levelUps"])
	}
	for _, talent := range rpg["talents"].(map[string]any) {
		card := talent.(map[string]any)
		if card["name"] == "Conferir proporções e curvas do contorno" || card["name"] == "Distinguir luz, meio-tom e sombra" {
			assertRank(card, 1, 50)
		}
	}
	for scope, id := range map[string]string{
		"classes": "desenho", "missions": "plano-contorno", "grades": "des-mapa", "trails": "des-mapa-observar",
	} {
		assertRank(rpg[scope].(map[string]any)[id], 2, 100)
	}
	atlas, ok := rpg["atlas"].(map[string]any)
	if !ok {
		t.Fatalf("atlas ausente: %v", rpg["atlas"])
	}
	trails := atlas["trails"].(map[string]any)
	design, ok := trails["des-mapa-personagens"].(map[string]any)
	if !ok || design["topicId"] != "desenho" || len(design["branches"].([]any)) != 5 {
		t.Fatalf("constelação de Design de personagens: %v", design)
	}
	day = "2027-01-05"
	state = request("PUT", `{"minutes":10}`)
	if math.Abs(state["xp"].(float64)-350.0/3) > 0.000001 {
		t.Fatalf("XP incompatível com duração: %+v", state)
	}
	if next := request("PUT", `{"minutes":30}`); next["xp"] != state["xp"] {
		t.Fatalf("sessão duplicada alterou saldo: %+v", next)
	}
	day = "2027-01-06"
	if next := request("PUT", ""); next["xp"] != state["xp"] || next["streak"] != float64(3) {
		t.Fatalf("sessão sem duração perdeu registro ou ganhou XP: %+v", next)
	}

	day = "2027-02-01"
	state = request("PUT", `{"minutes":10,"masteryResult":"  O limite da sombra manteve a inclinação.  "}`)
	if math.Abs(state["reward"].(float64)-50.0/3) > 0.000001 {
		t.Fatalf("recompensa do desafio: %v", state["reward"])
	}
	state = request("GET", "")
	rpg = state["rpg"].(map[string]any)
	evidence := rpg["mastery"].(map[string]any)
	if len(evidence) != 2 {
		t.Fatalf("resultado esperado nos dois talentos da missão: %v", evidence)
	}
	for _, value := range evidence {
		entry := value.(map[string]any)
		if entry["result"] != "O limite da sombra manteve a inclinação." || entry["date"] != day || entry["criterion"] == "" {
			t.Fatalf("evidência inválida: %v", entry)
		}
	}
}

func TestMasteryBoundaries(t *testing.T) {
	for level := 1; level <= 200; level++ {
		threshold := float64(900 * level * level)
		before := rankAt("", threshold-1)
		at := rankAt("", threshold)
		if before.Level != level-1 || before.Remaining != 1 ||
			at.Level != level || at.XP != float64(25*level*level) {
			t.Fatalf("limiar do nível %d: %+v, %+v", level, before, at)
		}
	}
	if master := rankAt("", 36_000_036); master.Title != "Mestre" || master.XP != 1_000_001 || master.Remaining != 0 || master.Fraction != 1 {
		t.Fatalf("ficha após o nível máximo: %+v", master)
	}
}

func TestUpgradeKeepsStoredTalentCredit(t *testing.T) {
	versioned := filepath.Join(t.TempDir(), "forge.db")
	db, err := openDatabase(versioned)
	if err != nil {
		t.Fatal(err)
	}
	_, err = db.Exec(`
 DROP TABLE session_reviews;
 DELETE FROM study_schedule WHERE study_date < '2027-01-04';
 DELETE FROM exercises WHERE id LIKE 'plano-aquecimento-%';
 ALTER TABLE exercises DROP COLUMN mastery_criterion;
 ALTER TABLE training_sessions DROP COLUMN mastery_result;
 PRAGMA user_version = 7;
 INSERT INTO training_sessions (id,training_date,exercise_id,duration_seconds) VALUES
  (1,'2026-12-25','cilindros',3600), (2,'2026-12-26','cilindros',NULL);
 INSERT INTO session_credits (session_id, skill_id, credited_seconds) VALUES (1,1,400);
 `)
	db.Close()
	if err != nil {
		t.Fatal(err)
	}
	db, err = openDatabase(versioned)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	w := httptest.NewRecorder()
	api(db, func() string { return "2026-12-27" }).ServeHTTP(w, httptest.NewRequest("GET", "/api/today", nil))
	var state progress
	if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil || w.Code != 200 ||
		len(state.History) != 2 || state.Streak != 2 || state.XP != 100 ||
		state.HistoryXP["2026-12-26"] != 0 || state.SkillSeconds["Perspectiva"] != 400 {
		t.Fatalf("histórico após migração: %d %s", w.Code, w.Body)
	}
}

func TestAtlasCreditsByTalentAndExercise(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	if _, err := db.Exec(`
 INSERT INTO exercises (id, topic_id, name) VALUES ('leitura', 'linguas', 'Leitura'), ('copia', 'desenho', 'Cópia');
 INSERT INTO skill_exercises (exercise_id, skill_id) VALUES ('leitura', 1), ('copia', 1);
 INSERT INTO training_sessions (id, training_date, exercise_id, duration_seconds) VALUES
  (1,'2026-12-24','cilindros',3600), (2,'2026-12-25','leitura',3600);
 INSERT INTO session_credits (session_id, skill_id, credited_seconds) VALUES (1,1,1800), (1,2,1800), (2,1,3600);
 DELETE FROM skill_exercises WHERE exercise_id='cilindros' AND skill_id=1;
 `); err != nil {
		t.Fatal(err)
	}
	w := httptest.NewRecorder()
	api(db, func() string { return "2026-12-27" }).ServeHTTP(w, httptest.NewRequest("GET", "/api/today", nil))
	var result struct {
		RPG struct {
			Atlas struct {
				Talents map[string][]struct {
					ID    string
					XP    float64
					Level int
				}
				Classes map[string][]string
			}
		}
	}
	if err := json.Unmarshal(w.Body.Bytes(), &result); err != nil || w.Code != 200 {
		t.Fatalf("GET /api/today: %d %s", w.Code, w.Body)
	}
	atlas := result.RPG.Atlas
	got := atlas.Talents["1"]
	if len(got) != 3 || got[0].ID != "cilindros" || got[0].XP != 50 || got[0].Level != 1 ||
		got[1].ID != "copia" || got[1].XP != 0 || got[2].ID != "leitura" || got[2].XP != 100 || got[2].Level != 2 {
		t.Fatalf("ramos do talento: %+v", got)
	}
	if len(atlas.Classes["linguas"]) != 1 || atlas.Classes["linguas"][0] != "1" {
		t.Fatalf("talentos de Línguas: %v", atlas.Classes["linguas"])
	}
}
