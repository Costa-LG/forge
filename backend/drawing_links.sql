-- Use the same links when upgrading an already seeded database and when
-- importing the drawing curriculum into a new database.
CREATE TEMP TABLE drawing_focus (exercise_id TEXT, subject_id TEXT, first_skill TEXT, second_skill TEXT);
INSERT INTO drawing_focus VALUES
 ('plano-aquecimento-silhueta', 'observar', 'des-contorno', NULL),
 ('plano-aquecimento-curvas', 'observar', 'des-contorno', NULL),
 ('plano-aquecimento-proporcao', 'observar', 'des-contorno', NULL),
 ('plano-aquecimento-sombra', 'valores', 'des-tom', NULL),
 ('plano-contorno', 'observar', 'des-contorno', 'des-tom'),
 ('plano-proporcoes-fruta', 'observar', 'des-contorno', NULL),
 ('plano-curvas-folha', 'observar', 'des-contorno', NULL),
 ('plano-volume', 'valores', 'des-tom', NULL),
 ('plano-limite-sombra', 'valores', 'des-tom', NULL),
 ('plano-cor', 'cor', 'des-cor', NULL),
 ('plano-amostras-luz', 'cor', 'des-cor', NULL),
 ('plano-cor-tres-valores', 'cor', 'des-cor', 'des-tom'),
 ('plano-composicao', 'compor', 'des-foco', 'des-cor'),
 ('plano-foco-miniatura', 'compor', 'des-foco', NULL),
 ('plano-figura', 'figura', 'des-estrutura', NULL),
 ('plano-relacoes-mao', 'figura', 'des-estrutura', NULL),
 ('plano-entre-dedos', 'figura', 'des-contorno', NULL),
 ('plano-recorte-miniatura', 'investigar', 'des-foco', 'des-analise'),
 ('plano-atelie-1', 'investigar', 'des-foco', 'des-analise'),
 ('plano-atelie-2', 'investigar', 'des-foco', 'des-analise'),
 ('plano-comparar-versoes', 'investigar', 'des-foco', 'des-analise'),
 ('plano-leitura-serie', 'apresentar', 'des-analise', NULL),
 ('plano-critica', 'apresentar', 'des-analise', NULL),
 ('plano-depois-critica', 'apresentar', 'des-analise', NULL),
 ('plano-reteste-observacao', 'observar', 'des-contorno', 'des-tom'),
 ('plano-diagnostico-traco', 'observar', 'des-contorno', 'des-tom'),
 ('plano-transferencia-miniatura', 'apresentar', 'des-analise', NULL),
 ('plano-transferencia', 'apresentar', 'des-analise', NULL);

INSERT INTO skill_exercises (exercise_id, skill_id)
 SELECT e.id, k.id FROM drawing_focus f JOIN exercises e ON e.id=f.exercise_id
 JOIN skills k ON k.catalog_key IN (f.first_skill,f.second_skill)
 ON CONFLICT DO NOTHING;

UPDATE exercises SET bibliographic_references='Forge · Plano de estudos de desenho e práticas de revisão.'
 WHERE id IN (SELECT exercise_id FROM drawing_focus) AND bibliographic_references IS NULL;

INSERT INTO subject_exercises (subject_id, exercise_id, required, bibliographic_references)
 SELECT s.id, e.id, 0, e.bibliographic_references
 FROM drawing_focus f JOIN subjects s ON s.id='des-mapa-'||f.subject_id
 JOIN exercises e ON e.id=f.exercise_id
 WHERE EXISTS (SELECT 1 FROM skill_exercises WHERE exercise_id=e.id)
 ON CONFLICT DO NOTHING;

DROP TABLE drawing_focus;
