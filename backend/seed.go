package main

import (
	"bytes"
	"context"
	"database/sql"
	_ "embed"
	"encoding/json"
	"errors"
	"fmt"
	"slices"

	sqlite "github.com/mattn/go-sqlite3"
)

//go:embed validate_catalog.sql
var validateCatalog string

var catalogTables = []string{"topics", "curricula", "subjects", "skills", "exercises", "subject_origins", "subject_skills", "subject_exercises", "skill_exercises", "skill_relations", "prerequisites"}

func catalogSnapshot(tx *sql.Tx) ([]byte, error) {
	var snapshot bytes.Buffer
	encoder := json.NewEncoder(&snapshot)
	for _, table := range catalogTables {
		rows, err := tx.Query("SELECT * FROM " + table + " ORDER BY rowid")
		if err != nil {
			return nil, err
		}
		columns, err := rows.Columns()
		if err != nil {
			rows.Close()
			return nil, err
		}
		values := make([]any, len(columns))
		dest := make([]any, len(columns))
		for i := range values {
			dest[i] = &values[i]
		}
		for rows.Next() {
			if err = rows.Scan(dest...); err != nil {
				rows.Close()
				return nil, err
			}
			if err = encoder.Encode(values); err != nil {
				rows.Close()
				return nil, err
			}
		}
		if err = rows.Err(); err != nil {
			rows.Close()
			return nil, err
		}
		rows.Close()
		snapshot.WriteByte(0)
	}
	return snapshot.Bytes(), nil
}

// A seed owns catalog data. The caller owns the transaction and user history.
func runSeed(db *sql.DB, script string, persist bool) error {
	ctx := context.Background()
	conn, err := db.Conn(ctx)
	if err != nil {
		return err
	}
	defer conn.Close()
	tx, err := conn.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	// Catalogs created before curation can have unreferenced content.
	if _, err = tx.Exec(`CREATE TEMP TABLE prior_skills AS SELECT id FROM skills;
 CREATE TEMP TABLE prior_exercises AS SELECT id FROM exercises;`); err != nil {
		return err
	}
	const recursiveQuery = 33 // SQLITE_RECURSIVE, omitted by go-sqlite3.
	authorize := func(action int, table, column, database string) int {
		switch action {
		case sqlite.SQLITE_SELECT, sqlite.SQLITE_READ, sqlite.SQLITE_FUNCTION, recursiveQuery:
			return sqlite.SQLITE_OK
		case sqlite.SQLITE_INSERT, sqlite.SQLITE_UPDATE:
			if database == "main" && slices.Contains(catalogTables, table) {
				return sqlite.SQLITE_OK
			}
		}
		return sqlite.SQLITE_DENY
	}
	executeScript := func() error {
		if err := conn.Raw(func(c any) error { c.(*sqlite.SQLiteConn).RegisterAuthorizer(authorize); return nil }); err != nil {
			return err
		}
		defer conn.Raw(func(c any) error { c.(*sqlite.SQLiteConn).RegisterAuthorizer(nil); return nil })
		_, err := tx.Exec(script)
		return err
	}
	execute := func() error {
		if err := executeScript(); err != nil {
			return err
		}
		_, err := tx.Exec(drawingLinks)
		return err
	}
	if err = execute(); err != nil {
		return err
	}
	var problem, item string
	err = tx.QueryRow(validateCatalog).Scan(&problem, &item)
	if err == nil {
		return fmt.Errorf("%s: %s", problem, item)
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return err
	}
	var grades int
	if err = tx.QueryRow("SELECT count(*) FROM curricula WHERE kind='forge' AND archived=0").Scan(&grades); err != nil {
		return err
	}
	if grades == 0 {
		return errors.New("seed sem grade Forge")
	}
	before, err := catalogSnapshot(tx)
	if err != nil {
		return err
	}
	if err = execute(); err != nil {
		return err
	}
	after, err := catalogSnapshot(tx)
	if err != nil {
		return err
	}
	if !bytes.Equal(before, after) {
		return errors.New("reaplicação alterou o catálogo")
	}
	if _, err = tx.Exec("DROP TABLE prior_skills; DROP TABLE prior_exercises"); err != nil {
		return err
	}
	if persist {
		return tx.Commit()
	}
	return nil
}
