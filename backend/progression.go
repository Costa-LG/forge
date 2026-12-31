package main

import (
	"database/sql"
	_ "embed"
	"math"
	"sort"
)

const maxLevel = 200

var masteryRanks = [...]struct {
	level int
	name  string
}{
	{0, "Recruta"}, {1, "Aprendiz"}, {5, "Escudeiro"}, {10, "Aventureiro"},
	{25, "Adepto"}, {50, "Veterano"}, {100, "Campeão"}, {150, "Herói"}, {200, "Mestre"},
}

type rank struct {
	Name      string  `json:"name"`
	Level     int     `json:"level"`
	Title     string  `json:"title"`
	XP        float64 `json:"xp"`
	Remaining int     `json:"remaining"`
	Fraction  float64 `json:"fraction"`
}

type levelUp struct {
	ID    string `json:"id"`
	Kind  string `json:"kind"`
	Name  string `json:"name"`
	Level int    `json:"level"`
	Title string `json:"title"`
}

type masteryEvidence struct {
	Date      string `json:"date"`
	Mission   string `json:"mission"`
	Criterion string `json:"criterion"`
	Result    string `json:"result"`
}

type atlasBranch struct {
	ID    string  `json:"id"`
	Level int     `json:"level"`
	XP    float64 `json:"xp"`
}

type atlasTrail struct {
	TopicID  string        `json:"topicId"`
	Branches []atlasBranch `json:"branches"`
}

type constellationAtlas struct {
	Talents map[string][]atlasBranch `json:"talents"`
	Trails  map[string]atlasTrail    `json:"trails"`
	Classes map[string][]string      `json:"classes"`
}

type rpgProgress struct {
	Atlas     constellationAtlas         `json:"atlas"`
	Character rank                       `json:"character"`
	Classes   map[string]rank            `json:"classes"`
	Missions  map[string]rank            `json:"missions"`
	Grades    map[string]rank            `json:"grades"`
	Trails    map[string]rank            `json:"trails"`
	Talents   map[string]rank            `json:"talents"`
	Mastery   map[string]masteryEvidence `json:"mastery"`
	LevelUps  []levelUp                  `json:"levelUps"`
}

func levelSeconds(level int) float64 {
	return float64(900 * level * level)
}

func rankAt(name string, seconds float64) rank {
	level := sort.Search(maxLevel+1, func(n int) bool {
		return levelSeconds(n) > seconds
	}) - 1
	title := masteryRanks[sort.Search(len(masteryRanks), func(i int) bool {
		return masteryRanks[i].level > level
	})-1].name
	card := rank{Name: name, Level: level, Title: title, XP: seconds / 36, Fraction: 1}
	if level < maxLevel {
		lower, upper := levelSeconds(level), levelSeconds(level+1)
		card.Remaining = int(math.Ceil(upper - seconds))
		card.Fraction = (seconds - lower) / (upper - lower)
	}
	return card
}

func (r *rpgProgress) addLevelUp(kind, id string, card rank, total, today float64) {
	if today > 0 && card.Level > rankAt(card.Name, math.Max(0, total-today)).Level {
		r.LevelUps = append(r.LevelUps, levelUp{ID: id, Kind: kind, Name: card.Name, Level: card.Level, Title: card.Title})
	}
}

//go:embed progression.sql
var progressionQuery string

func (p *progress) loadRPG(tx *sql.Tx, total, today int) error {
	r := &p.RPG
	r.Character = rankAt("Personagem", float64(total))
	p.XP = r.Character.XP
	r.LevelUps = []levelUp{}
	r.addLevelUp("Personagem", "character", r.Character, float64(total), float64(today))
	r.Classes = map[string]rank{}
	r.Missions = map[string]rank{}
	r.Grades = map[string]rank{}
	r.Trails = map[string]rank{}
	r.Talents = map[string]rank{}
	r.Mastery = map[string]masteryEvidence{}
	groups := map[string]map[string]rank{
		"Classe": r.Classes, "Missão": r.Missions, "Grade": r.Grades,
		"Trilha": r.Trails, "Talento": r.Talents,
	}
	rows, err := tx.Query(progressionQuery, p.Date)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var kind, id, name string
		var seconds, todaySeconds float64
		if err := rows.Scan(&kind, &id, &name, &seconds, &todaySeconds); err != nil {
			return err
		}
		card := rankAt(name, seconds)
		groups[kind][id] = card
		r.addLevelUp(kind, id, card, seconds, todaySeconds)
		if kind == "Talento" && seconds > 0 {
			p.SkillSeconds[name] = seconds
		}
	}
	if err := rows.Err(); err != nil {
		return err
	}
	evidence, err := tx.Query(`
 SELECT c.skill_id, s.training_date, e.name, e.mastery_criterion, s.mastery_result
 FROM training_sessions s JOIN session_credits c ON c.session_id=s.id
 JOIN exercises e ON e.id=s.exercise_id
 WHERE s.mastery_result IS NOT NULL ORDER BY s.training_date DESC`)
	if err != nil {
		return err
	}
	defer evidence.Close()
	for evidence.Next() {
		var id string
		var entry masteryEvidence
		if err := evidence.Scan(&id, &entry.Date, &entry.Mission, &entry.Criterion, &entry.Result); err != nil {
			return err
		}
		if _, exists := r.Mastery[id]; !exists {
			r.Mastery[id] = entry
		}
	}
	if err := evidence.Err(); err != nil {
		return err
	}
	return r.loadAtlas(tx)
}

//go:embed atlas.sql
var atlasQuery string

func (r *rpgProgress) loadAtlas(tx *sql.Tx) error {
	r.Atlas = constellationAtlas{
		Talents: make(map[string][]atlasBranch),
		Trails:  make(map[string]atlasTrail),
		Classes: make(map[string][]string),
	}
	rows, err := tx.Query(atlasQuery)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var kind, owner, item, topic string
		var seconds float64
		if err := rows.Scan(&kind, &owner, &item, &topic, &seconds); err != nil {
			return err
		}
		switch kind {
		case "talent":
			rank := rankAt("", seconds)
			r.Atlas.Talents[owner] = append(r.Atlas.Talents[owner], atlasBranch{ID: item, Level: rank.Level, XP: rank.XP})
		case "class":
			r.Atlas.Classes[owner] = append(r.Atlas.Classes[owner], item)
		case "trail":
			rank := r.Missions[item]
			trail := r.Atlas.Trails[owner]
			trail.TopicID = topic
			trail.Branches = append(trail.Branches, atlasBranch{ID: item, Level: rank.Level, XP: rank.XP})
			r.Atlas.Trails[owner] = trail
		}
	}
	return rows.Err()
}
