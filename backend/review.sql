CREATE TABLE session_reviews (
    session_id INTEGER PRIMARY KEY REFERENCES training_sessions(id),
    difficulty INTEGER CHECK (difficulty BETWEEN 1 AND 5),
    result TEXT CHECK (result IN ('without_help', 'with_help', 'not_yet')),
    next_date TEXT UNIQUE REFERENCES study_schedule(study_date),
    CHECK ((difficulty IS NULL) = (result IS NULL)),
    CHECK (next_date IS NULL OR result IS NOT NULL)
);

PRAGMA user_version = 10;
