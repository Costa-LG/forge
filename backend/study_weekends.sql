INSERT INTO study_schedule (study_date, exercise_id) VALUES
    ('2027-01-09', 'plano-proporcoes-fruta'),
    ('2027-01-10', 'plano-limite-sombra'),
    ('2027-01-16', 'plano-amostras-luz'),
    ('2027-01-17', 'plano-foco-miniatura'),
    ('2027-01-23', 'plano-relacoes-mao'),
    ('2027-01-24', 'plano-recorte-miniatura'),
    ('2027-01-30', 'plano-comparar-versoes'),
    ('2027-01-31', 'plano-depois-critica')
ON CONFLICT(study_date) DO NOTHING;

PRAGMA user_version = 9;
