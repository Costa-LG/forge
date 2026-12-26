ALTER TABLE topics ADD COLUMN description TEXT;
ALTER TABLE topics ADD COLUMN bibliographic_references TEXT;
ALTER TABLE exercises ADD COLUMN bibliographic_references TEXT;
ALTER TABLE skills ADD COLUMN bibliographic_references TEXT;
ALTER TABLE skill_relations ADD COLUMN bibliographic_references TEXT;
ALTER TABLE skill_exercises ADD COLUMN bibliographic_references TEXT;
ALTER TABLE training_sessions ADD COLUMN bibliographic_references TEXT;
ALTER TABLE session_credits ADD COLUMN bibliographic_references TEXT;

-- Keep v1 IDs usable by the daily mission and historical credits. Release
-- the original names for independently sourced records in the curated catalog.
ALTER TABLE skills ADD COLUMN legacy_name TEXT;
ALTER TABLE skills ADD COLUMN catalog_key TEXT;
CREATE UNIQUE INDEX skill_catalog_key ON skills(catalog_key);
UPDATE skills SET legacy_name=name, name='[mock ' || id || '] ' || name
 WHERE (id,name) IN ((1,'Perspectiva'),(2,'Percepção espacial'),(3,'Coordenação motora'));
UPDATE exercises SET name='[mock] Cilindros em perspectiva'
 WHERE id='cilindros' AND name='Cilindros em perspectiva';

CREATE TABLE curricula (
 id TEXT PRIMARY KEY NOT NULL,
 topic_id TEXT NOT NULL REFERENCES topics,
 name TEXT NOT NULL,
 kind TEXT NOT NULL CHECK(kind IN ('forge','source')),
 institution TEXT, country TEXT, version TEXT, bibliographic_references TEXT
);
CREATE UNIQUE INDEX forge_curriculum ON curricula(topic_id) WHERE kind='forge';
CREATE TABLE subjects (
 id TEXT PRIMARY KEY NOT NULL, curriculum_id TEXT NOT NULL REFERENCES curricula,
 name TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0, period TEXT,
 description TEXT, bibliographic_references TEXT, assessment TEXT, assessment_source TEXT,
 CHECK (assessment IS NULL OR (length(trim(assessment))>0 AND length(trim(coalesce(assessment_source,'')))>0))
);
CREATE TABLE subject_origins (
 subject_id TEXT NOT NULL REFERENCES subjects, origin_id TEXT NOT NULL REFERENCES subjects,
 bibliographic_references TEXT, PRIMARY KEY(subject_id,origin_id), CHECK(subject_id<>origin_id)
);
CREATE TABLE subject_skills (
 subject_id TEXT NOT NULL REFERENCES subjects, skill_id INTEGER NOT NULL REFERENCES skills,
 bibliographic_references TEXT, PRIMARY KEY(subject_id,skill_id)
);
CREATE TABLE subject_exercises (
 subject_id TEXT NOT NULL REFERENCES subjects, exercise_id TEXT NOT NULL REFERENCES exercises,
 required INTEGER CHECK(required IN (0,1)), bibliographic_references TEXT,
 PRIMARY KEY(subject_id,exercise_id)
);
CREATE TABLE prerequisites (
 subject_id TEXT NOT NULL REFERENCES subjects, requires_id TEXT NOT NULL REFERENCES subjects,
 author TEXT NOT NULL, reason TEXT NOT NULL, bibliographic_references TEXT,
 PRIMARY KEY(subject_id,requires_id), CHECK(subject_id<>requires_id)
);
CREATE VIEW ancestors AS
 WITH RECURSIVE paths(subject_id,requires_id) AS (
 SELECT subject_id,requires_id FROM prerequisites UNION
 SELECT p.subject_id,r.requires_id FROM paths p JOIN prerequisites r ON r.subject_id=p.requires_id
 ) SELECT * FROM paths;
CREATE TRIGGER check_prerequisite AFTER INSERT ON prerequisites BEGIN
 SELECT RAISE(ABORT,'pré-requisito circular ou de outra grade') WHERE
 EXISTS(SELECT 1 FROM ancestors WHERE subject_id=requires_id) OR
 (SELECT curriculum_id FROM subjects WHERE id=NEW.subject_id)<>
 (SELECT curriculum_id FROM subjects WHERE id=NEW.requires_id);
END;
CREATE TRIGGER immutable_prerequisite BEFORE UPDATE OF subject_id,requires_id ON prerequisites
 WHEN OLD.subject_id<>NEW.subject_id OR OLD.requires_id<>NEW.requires_id
 BEGIN SELECT RAISE(ABORT,'substitua o vínculo'); END;

CREATE TABLE completed_activities (
 subject_id TEXT NOT NULL, exercise_id TEXT NOT NULL, bibliographic_references TEXT,
 PRIMARY KEY(subject_id,exercise_id),
 FOREIGN KEY(subject_id,exercise_id) REFERENCES subject_exercises
);
CREATE TABLE assessment_passes (
 subject_id TEXT PRIMARY KEY NOT NULL REFERENCES subjects, criterion TEXT NOT NULL, bibliographic_references TEXT
);
CREATE VIEW subject_progress AS SELECT s.id,
 EXISTS(SELECT 1 FROM subject_exercises e WHERE e.subject_id=s.id AND required=1) AND
 NOT EXISTS(SELECT 1 FROM subject_exercises e LEFT JOIN completed_activities d USING(subject_id,exercise_id)
 WHERE e.subject_id=s.id AND required=1 AND d.subject_id IS NULL) AND
 (assessment IS NULL OR EXISTS(SELECT 1 FROM assessment_passes WHERE subject_id=s.id AND criterion=s.assessment)) AS complete
 FROM subjects s;
CREATE VIEW subject_access AS SELECT s.id, s.complete,
 NOT EXISTS(SELECT 1 FROM ancestors a JOIN subject_progress p ON p.id=a.requires_id
 WHERE a.subject_id=s.id AND NOT p.complete) AS available FROM subject_progress s;
PRAGMA user_version=2;
