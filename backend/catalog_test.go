package main

import (
	"database/sql"
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestCurriculumUnlock(t *testing.T) {
	path := filepath.Join(t.TempDir(), "forge.db")
	old, err := sql.Open("sqlite3", path)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = old.Exec(schema); err != nil {
		t.Fatal(err)
	}
	if _, err = old.Exec(`INSERT INTO training_sessions VALUES (1,'2026-01-01','cilindros',600);
 INSERT INTO session_credits VALUES (1,1,200),(1,2,200),(1,3,200)`); err != nil {
		t.Fatal(err)
	}
	old.Close()
	db, err := openDatabase(path)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	_, err = db.Exec(`
 UPDATE topics SET image_url='https://example.org/topic.jpg' WHERE id='desenho';
 UPDATE skills SET image_url='https://example.org/skill.jpg' WHERE id=1;
 INSERT INTO curricula(id,topic_id,name,kind) VALUES ('f','desenho','Grade Forge','forge');
 INSERT INTO subjects(id,curriculum_id,name,assessment,assessment_source) VALUES ('a','f','Inicial','Critério A','Manual §1'),('b','f','Seguinte',NULL,NULL);
 INSERT INTO exercises(id,topic_id,name,bibliographic_references) VALUES ('x','desenho','Estudo X','Roteiro §2');
 INSERT INTO subject_exercises(subject_id,exercise_id,required,bibliographic_references) VALUES ('a','x',1,'Roteiro §2'),('b','x',1,'Roteiro §2');
 UPDATE exercises SET image_url='https://example.org/exercise.jpg' WHERE id='x';
 INSERT INTO skill_exercises(exercise_id,skill_id) VALUES ('x',1);
 INSERT INTO subject_skills(subject_id,skill_id) VALUES ('a',1);
 INSERT INTO prerequisites(subject_id,requires_id,author,reason,bibliographic_references) VALUES ('b','a','Forge','Justificativa','Livro e roteiro');
 `)
	if err != nil {
		t.Fatal(err)
	}
	h := api(db, func() string { return "2026-01-02" })
	call := func(method, path string, want int) string {
		t.Helper()
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest(method, path, nil))
		if w.Code != want {
			t.Fatalf("%s %s: %d %s", method, path, w.Code, w.Body)
		}
		return w.Body.String()
	}
	body := call("GET", "/api/curricula", 200)
	for _, want := range []string{"Critério A", `"topicImageUrl":"https://example.org/topic.jpg"`, `"imageUrl":"https://example.org/exercise.jpg"`, `"imageUrl":"https://example.org/skill.jpg"`} {
		if !strings.Contains(body, want) {
			t.Fatalf("campo ausente: %s", want)
		}
	}
	if _, err = db.Exec(`INSERT INTO exercises(id,topic_id,name) VALUES ('locked','desenho','Atividade final');
 INSERT INTO subject_exercises(subject_id,exercise_id,required) VALUES ('b','locked',0)`); err != nil {
		t.Fatal(err)
	}
	daily := httptest.NewRecorder()
	h.ServeHTTP(daily, httptest.NewRequest("PUT", "/api/days/2026-01-02", strings.NewReader(`{"exerciseId":"locked","minutes":10}`)))
	if daily.Code != 409 {
		t.Fatalf("treino bloqueado aceito: %d", daily.Code)
	}
	call("PUT", "/api/subjects/b/exercises/x", 409)
	call("PUT", "/api/subjects/a/exercises/x", 204)
	call("PUT", "/api/subjects/b/exercises/x", 409)
	call("PUT", "/api/subjects/a/approval", 204)
	call("PUT", "/api/subjects/b/exercises/x", 204)
	call("PUT", "/api/subjects/b/exercises/x", 204)
	if _, err = db.Exec("INSERT INTO prerequisites(subject_id,requires_id,author,reason,bibliographic_references) VALUES ('a','b','Forge','ciclo','ref')"); err == nil {
		t.Fatal("ciclo aceito")
	}
	if _, err = db.Exec("UPDATE subjects SET assessment='Critério revisado' WHERE id='a'"); err != nil {
		t.Fatal(err)
	}
	call("PUT", "/api/subjects/b/exercises/x", 409)
	var count int
	if err = db.QueryRow("SELECT count(*) FROM session_credits").Scan(&count); err != nil || count != 3 {
		t.Fatalf("histórico %d %v", count, err)
	}
}

func TestDrawingSeed(t *testing.T) {
	db := testDatabase(t, t.TempDir())
	script, err := os.ReadFile("seeds/desenho.sql")
	if err != nil {
		t.Fatal(err)
	}
	if err = runSeed(db, string(script), true); err != nil {
		t.Fatal(err)
	}
	var links, branches, inputs int
	err = db.QueryRow(`SELECT count(*),
	 count(CASE WHEN p.catalog_key='des-tom' THEN 1 END),
	 count(CASE WHEN c.catalog_key='des-analise' THEN 1 END)
	 FROM skill_relations r
	 JOIN skills p ON p.id=r.parent_skill_id
	 JOIN skills c ON c.id=r.child_skill_id
	 WHERE trim(coalesce(r.bibliographic_references,''))<>''`).Scan(&links, &branches, &inputs)
	if err != nil || links != 14 || branches != 3 || inputs != 4 {
		t.Fatalf("grafo de desenho: %d vínculos, %d ramificações e %d entradas na análise, erro %v", links, branches, inputs, err)
	}
	err = runSeed(db, `INSERT INTO skill_relations (parent_skill_id,child_skill_id)
	 SELECT a.id,b.id FROM skills a CROSS JOIN skills b
	 WHERE a.catalog_key='des-analise' AND b.catalog_key='des-tom';`, true)
	if err == nil || !strings.Contains(err.Error(), "Relação circular entre habilidades") {
		t.Fatalf("esperava rejeição do ciclo entre análise, tom e cor: %v", err)
	}
	w := httptest.NewRecorder()
	api(db, func() string { return "2026-01-02" }).ServeHTTP(w, httptest.NewRequest("GET", "/api/curricula", nil))
	type skill struct{ Name, ImageURL string }
	var grades []struct {
		Kind, TopicImageURL string
		Subjects            []struct {
			ID         string
			Origins    []struct{ ID string }
			Skills     []skill
			Activities []struct {
				ID, Source, ImageURL string
				Skills               []skill
			}
		}
	}
	if err = json.Unmarshal(w.Body.Bytes(), &grades); err != nil {
		t.Fatal(err)
	}
	if len(grades) != 8 || grades[0].Kind != "forge" || len(grades[0].Subjects) != 8 {
		t.Fatal("esperava oito grades, com as oito disciplinas do Forge na primeira")
	}
	checkImage := func(name, image string) {
		t.Helper()
		if !strings.HasPrefix(image, "https://") {
			t.Errorf("imagem ausente ou inválida em %s: %q", name, image)
		}
	}
	checkImage("Desenho", grades[0].TopicImageURL)
	exercises := make(map[string]bool)
	skills := make(map[string]bool)
	for _, s := range grades[0].Subjects {
		if len(s.Origins) == 0 || len(s.Activities) == 0 || len(s.Skills) == 0 {
			t.Fatalf("disciplina incompleta: %s", s.ID)
		}
		for _, k := range s.Skills {
			checkImage(k.Name, k.ImageURL)
		}
		for _, a := range s.Activities {
			if a.Source == "" || len(a.Skills) == 0 {
				t.Fatalf("atividade incompleta: %s", a.ID)
			}
			// Calendar practices are text-only; the curated activities retain images.
			if !strings.HasPrefix(a.ID, "plano-") {
				checkImage(a.ID, a.ImageURL)
			}
			exercises[a.ID] = true
			for _, k := range a.Skills {
				skills[k.Name] = true
				checkImage(k.Name, k.ImageURL)
			}
		}
	}
	if len(exercises) != 55 || len(skills) != 14 {
		t.Fatalf("percurso com %d exercícios e %d habilidades", len(exercises), len(skills))
	}
	for _, suffix := range []string{
		"UPDATE training_sessions SET duration_seconds=1;",
		"UPDATE exercises SET archived=1 WHERE id='des-botanica';",
		"UPDATE skills SET bibliographic_references=NULL WHERE legacy_name IS NULL;",
		"UPDATE topics SET name=name || '!' WHERE id='desenho';",
	} {
		// Use only the extra command so a second run can reveal cumulative changes.
		if err := runSeed(db, suffix, true); err == nil {
			t.Fatalf("aceitou seed inválido: %s", suffix)
		}
	}
	var name string
	if err = db.QueryRow("SELECT name FROM topics WHERE id='desenho'").Scan(&name); err != nil || name != "Desenho" {
		t.Fatalf("rollback: %q %v", name, err)
	}
}
