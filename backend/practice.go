package main

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
)

const cylinders = "cilindros"

type catalog map[string]map[string]bool

var exercises = catalog{
	cylinders: {"Perspectiva": true, "Percepção espacial": true, "Coordenação motora": true},
}

type session struct {
	Exercise     string             `json:"exercise"`
	Minutes      int                `json:"minutes"`
	SkillSeconds map[string]float64 `json:"skillSeconds"`
}

func (c catalog) practice(exercise string, minutes int) session {
	s := session{Exercise: exercise, Minutes: minutes, SkillSeconds: map[string]float64{}}
	if minutes == 0 {
		return s
	}
	for skill := range c[exercise] {
		count := 0
		for _, skills := range c {
			if skills[skill] {
				count++
			}
		}
		s.SkillSeconds[skill] = float64(minutes*60) / float64(len(c[exercise])*count)
	}
	return s
}

// Publish the whole day at once. A retry must never replace an earlier session,
// including a legacy day that has no duration.
func saveDay(dir, day string, s session) error {
	dest := filepath.Join(dir, day)
	if info, err := os.Lstat(dest); err == nil {
		if !info.IsDir() {
			return os.ErrExist
		}
		return nil
	} else if !errors.Is(err, os.ErrNotExist) {
		return err
	}
	tmp, err := os.MkdirTemp(dir, ".session-")
	if err != nil {
		return err
	}
	defer os.RemoveAll(tmp)
	data, err := json.Marshal(s)
	if err != nil {
		return err
	}
	if err := os.WriteFile(filepath.Join(tmp, "session.json"), data, 0600); err != nil {
		return err
	}
	if err := os.Rename(tmp, dest); err != nil {
		if info, statErr := os.Lstat(dest); statErr != nil || !info.IsDir() {
			return err
		}
	}
	return nil
}

func readDay(dir, day string) (session, error) {
	var s session
	data, err := os.ReadFile(filepath.Join(dir, day, "session.json"))
	if errors.Is(err, os.ErrNotExist) {
		return s, nil
	}
	if err != nil {
		return s, err
	}
	err = json.Unmarshal(data, &s)
	return s, err
}
