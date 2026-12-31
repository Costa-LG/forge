package main

import (
	"encoding/json"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestReviewPilot(t *testing.T) {
	dir := t.TempDir()
	day := "2027-01-05"
	db := testDatabase(t, dir)
	type assessment struct {
		Difficulty int
		Result     string
		NextDate   string
	}
	type snapshot struct {
		ReviewPending bool
		Reviews       map[string]assessment
		ReviewPlan    map[string]struct {
			ID   string
			Mode string
		}
		TodayMission string
		XP           float64
	}
	request := func(method, suffix, body string, status int) snapshot {
		t.Helper()
		path := "/api/today"
		if method == "PUT" {
			path = "/api/days/" + day + suffix
		}
		w := httptest.NewRecorder()
		api(db, func() string { return day }).ServeHTTP(w, httptest.NewRequest(method, path, strings.NewReader(body)))
		if w.Code != status {
			t.Fatalf("%s %s: obtive %d, queria %d (%s)", method, path, w.Code, status, w.Body)
		}
		var state snapshot
		if status == 200 {
			if err := json.Unmarshal(w.Body.Bytes(), &state); err != nil {
				t.Fatal(err)
			}
		}
		return state
	}
	request("PUT", "/review", `{"difficulty":4,"result":"with_help"}`, 409)
	done := request("PUT", "", `{"minutes":12}`, 200)
	if !done.ReviewPending {
		t.Fatal("a prática curta concluída deve oferecer a avaliação")
	}
	for _, body := range []string{`{}`, `{"difficulty":0,"result":"with_help"}`, `{"difficulty":6,"result":"without_help"}`, `{"difficulty":2,"result":"x"}`, `{"skip":true,"difficulty":0}`} {
		request("PUT", "/review", body, 400)
	}
	first := request("PUT", "/review", `{"difficulty":4,"result":"with_help"}`, 200)
	if first.ReviewPending || first.Reviews[day].Difficulty != 4 || first.Reviews[day].Result != "with_help" ||
		first.Reviews[day].NextDate != "2027-01-08" || first.ReviewPlan["2027-01-08"].ID != "plano-proporcoes-fruta" ||
		first.ReviewPlan["2027-01-08"].Mode != "retry" || first.XP != done.XP {
		t.Fatalf("avaliação ou revisão incorreta: %+v", first)
	}
	request("PUT", "/review", `{"skip":true}`, 200)
	db = testDatabase(t, dir)
	if got := request("GET", "", "", 200); got.Reviews[day].Difficulty != 4 || got.ReviewPlan["2027-01-08"].Mode != "retry" {
		t.Fatalf("avaliação não persistida: %+v", got)
	}
	day = "2027-01-07"
	if got := request("PUT", "", "", 200); got.ReviewPending {
		t.Fatal("sessão longa entrou no piloto")
	}
	request("PUT", "/review", `{"skip":true}`, 409)
	day = "2027-01-08"
	if got := request("PUT", "", `{"exerciseId":"plano-proporcoes-fruta","minutes":10}`, 200); !got.ReviewPending || got.TodayMission != "plano-proporcoes-fruta" {
		t.Fatalf("revisão sugerida indisponível: %+v", got)
	}
	if got := request("PUT", "/review", `{"difficulty":5,"result":"without_help"}`, 200); got.Reviews[day].NextDate != "" {
		t.Fatalf("alongou na primeira execução bem-sucedida: %+v", got.Reviews[day])
	}
	day = "2027-01-09"
	if got := request("PUT", "", "", 200); !got.ReviewPending {
		t.Fatal("o reteste também deve oferecer a avaliação")
	}
	early := request("PUT", "/review", `{"difficulty":5,"result":"without_help"}`, 200)
	if early.Reviews[day].NextDate != "" {
		t.Fatalf("alongou antes do intervalo mínimo: %+v", early.Reviews[day])
	}
	day = "2027-01-10"
	request("PUT", "", "", 200)
	if got := request("PUT", "/review", `{"skip":true}`, 200); got.ReviewPending || got.Reviews[day].Difficulty != 0 || got.Reviews[day].Result != "" {
		t.Fatalf("pular a avaliação: %+v", got)
	}
	day = "2027-01-11"
	request("PUT", "", "", 200)
	day = "2027-01-12"
	request("PUT", "", `{"minutes":10}`, 200)
	request("PUT", "/review", `{"difficulty":3,"result":"without_help"}`, 200)
	day = "2027-01-16"
	request("PUT", "", `{"minutes":10}`, 200)
	if got := request("PUT", "/review", `{"difficulty":5,"result":"without_help"}`, 200); got.Reviews[day].NextDate != "2027-01-23" ||
		got.ReviewPlan["2027-01-23"].ID != "plano-amostras-luz" || got.ReviewPlan["2027-01-23"].Mode != "vary" {
		t.Fatalf("reteste bem-sucedido deve sugerir variação posterior: %+v", got)
	}
}
