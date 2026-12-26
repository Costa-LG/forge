package main

import (
	"encoding/json"
	"net/http/httptest"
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
		api(dir, func() string { return day }).ServeHTTP(w, req)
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
