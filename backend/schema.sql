CREATE TABLE topics (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE skills (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE exercises (
    id TEXT PRIMARY KEY NOT NULL,
    topic_id TEXT NOT NULL REFERENCES topics(id),
    name TEXT NOT NULL,
    description TEXT,
    estimated_minutes INTEGER CHECK (estimated_minutes > 0),
    UNIQUE (topic_id, name)
);

CREATE TABLE skill_exercises (
    exercise_id TEXT NOT NULL REFERENCES exercises(id),
    skill_id INTEGER NOT NULL REFERENCES skills(id),
    PRIMARY KEY (exercise_id, skill_id)
);
CREATE INDEX exercises_by_skill ON skill_exercises(skill_id);

CREATE TABLE skill_relations (
    parent_skill_id INTEGER NOT NULL REFERENCES skills(id),
    child_skill_id INTEGER NOT NULL REFERENCES skills(id),
    PRIMARY KEY (parent_skill_id, child_skill_id),
    CHECK (parent_skill_id <> child_skill_id)
);

CREATE TABLE training_sessions (
    id INTEGER PRIMARY KEY,
    training_date TEXT NOT NULL UNIQUE,
    exercise_id TEXT NOT NULL REFERENCES exercises(id),
    duration_seconds INTEGER CHECK (duration_seconds BETWEEN 60 AND 86400)
);

CREATE TABLE session_credits (
    session_id INTEGER NOT NULL REFERENCES training_sessions(id),
    skill_id INTEGER NOT NULL REFERENCES skills(id),
    credited_seconds REAL NOT NULL CHECK (credited_seconds > 0),
    PRIMARY KEY (session_id, skill_id)
);

INSERT INTO topics VALUES ('desenho', 'Desenho'), ('linguas', 'Línguas');
INSERT INTO exercises (id, topic_id, name, description) VALUES
    ('cilindros', 'desenho', 'Cilindros em perspectiva',
     'Desenhe cilindros em diferentes inclinações. Trace o eixo central e alinhe as elipses das duas extremidades.');
INSERT INTO skills (id, name) VALUES
    (1, 'Perspectiva'), (2, 'Percepção espacial'), (3, 'Coordenação motora');
INSERT INTO skill_exercises VALUES ('cilindros', 1), ('cilindros', 2), ('cilindros', 3);

PRAGMA user_version = 1;
