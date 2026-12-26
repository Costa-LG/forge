package main

import (
	"database/sql"
	"net/http/httptest"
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
