package main

import (
	"database/sql"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestArchivedCurriculumKeepsProgressOffActiveMap(t *testing.T) {
	path := filepath.Join(t.TempDir(), "v2.db")
	old, err := sql.Open("sqlite3", path)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = old.Exec(schema + catalogSchema + `
	INSERT INTO curricula(id,topic_id,name,kind) VALUES ('old','desenho','Grade antiga','forge');
	INSERT INTO subjects(id,curriculum_id,name) VALUES ('first','old','Primeiro');
	INSERT INTO subject_exercises(subject_id,exercise_id,required) VALUES ('first','cilindros',1);
	INSERT INTO completed_activities(subject_id,exercise_id) VALUES ('first','cilindros');`); err != nil {
		t.Fatal(err)
	}
	old.Close()
	db, err := openDatabase(path)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if _, err = db.Exec(`UPDATE curricula SET archived=1 WHERE id='old';
	INSERT INTO curricula(id,topic_id,name,kind) VALUES ('new','desenho','Grade atual','forge');`); err != nil {
		t.Fatal(err)
	}
	h := api(db, func() string { return "2026-01-01" })
	w := httptest.NewRecorder()
	h.ServeHTTP(w, httptest.NewRequest("GET", "/api/curricula", nil))
	if w.Code != 200 || strings.Contains(w.Body.String(), "Grade antiga") || !strings.Contains(w.Body.String(), "Grade atual") {
		t.Fatal(w.Body.String())
	}
	w = httptest.NewRecorder()
	h.ServeHTTP(w, httptest.NewRequest("PUT", "/api/subjects/first/exercises/cilindros", nil))
	if w.Code != 409 {
		t.Fatalf("atividade arquivada: %d", w.Code)
	}
	var n int
	if err = db.QueryRow("SELECT count(*) FROM completed_activities WHERE subject_id='first'").Scan(&n); err != nil || n != 1 {
		t.Fatalf("histórico: %d %v", n, err)
	}
}

func TestRetiredDrawingMaterialPreservesProgress(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	script, err := os.ReadFile("seeds/desenho.sql")
	if err != nil {
		t.Fatal(err)
	}
	if err := runSeed(db, string(script), true); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(`
		INSERT INTO curricula(id,topic_id,name,kind,bibliographic_references) VALUES ('des-arteaga','desenho','Origem antiga','source','Referência');
		INSERT INTO subjects(id,curriculum_id,name,bibliographic_references) VALUES ('antiga','des-arteaga','Unidade','Referência');
		INSERT INTO subject_origins(subject_id,origin_id) VALUES ('des-mapa-figura','antiga');
		INSERT INTO exercises(id,topic_id,name,description,bibliographic_references) VALUES ('des-mao-hachura','desenho','Prática antiga','Enunciado','Fonte');
		INSERT INTO subject_exercises(subject_id,exercise_id,required,bibliographic_references)
		 VALUES ('des-mapa-figura','des-mao-hachura',0,'Fonte');
		INSERT INTO skill_exercises(exercise_id,skill_id) SELECT 'des-mao-hachura',id FROM skills WHERE catalog_key='des-hachura';
		INSERT INTO completed_activities(subject_id,exercise_id) VALUES ('des-mapa-figura','des-mao-hachura');
		INSERT INTO training_sessions(training_date,exercise_id) VALUES ('2026-01-01','des-mao-hachura');
	`); err != nil {
		t.Fatal(err)
	}
	if err := runSeed(db, string(script), true); err != nil {
		t.Fatal(err)
	}
	handler := api(db, func() string { return "2026-01-02" })
	page := httptest.NewRecorder()
	handler.ServeHTTP(page, httptest.NewRequest("GET", "/api/curricula", nil))
	if page.Code != 200 || strings.Contains(page.Body.String(), "Origem antiga") || strings.Contains(page.Body.String(), "Prática antiga") {
		t.Fatal("material antigo ainda visível no fluxograma")
	}
	completion := httptest.NewRecorder()
	handler.ServeHTTP(completion, httptest.NewRequest("PUT", "/api/subjects/des-mapa-figura/exercises/des-mao-hachura", nil))
	if completion.Code != 409 {
		t.Fatalf("exercício arquivado aceitou conclusão: %d", completion.Code)
	}
	if err := saveDay(db, "2026-01-02", "des-mao-hachura", 20, ""); err != sql.ErrNoRows {
		t.Fatalf("exercício arquivado aceitou treino: %v", err)
	}
	var count int
	if err := db.QueryRow(`SELECT count(*) FROM completed_activities JOIN training_sessions USING(exercise_id)
		WHERE exercise_id='des-mao-hachura'`).Scan(&count); err != nil || count != 1 {
		t.Fatalf("histórico: %d %v", count, err)
	}
}
