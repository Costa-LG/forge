CREATE TABLE study_schedule (
    study_date TEXT PRIMARY KEY NOT NULL,
    exercise_id TEXT NOT NULL REFERENCES exercises(id)
);

INSERT INTO exercises (id, topic_id, name, description, estimated_minutes) VALUES
    ('plano-contorno', 'desenho', 'Observação e contorno', 'Desenhe uma fruta por 10 minutos e guarde o primeiro estudo. Copie um contorno botânico, compare com um decalque e corrija uma divergência.', 60),
    ('plano-volume', 'desenho', 'Valores e volume', 'Comece copiando outro contorno antes de conferir com o decalque. Desenhe uma fruta e outro objeto em três valores sob luz lateral. Compare a maior massa escura com a foto e corrija a borda que mais afeta o volume.', 60),
    ('plano-cor', 'desenho', 'Cor observada', 'Prepare duas amostras de cor observada e uma da cor que dá nome ao objeto. Faça um estudo e compare as amostras com o objeto pela claridade e pela tendência ao amarelo ou ao azul.', 60),
    ('plano-composicao', 'desenho', 'Composição', 'Reserve 10 minutos para retomar valores com um legume e testar cor com outro objeto natural. Organize frotagens em duas composições e confira em miniatura para onde o contraste leva o olhar.', 60),
    ('plano-figura', 'desenho', 'Figura humana', 'Desenhe sua mão em repouso, marcando pulso, articulações e pontas dos dedos. Confira uma inclinação e uma sobreposição com a pose e refaça a relação que mais afeta o gesto.', 60),
    ('plano-atelie-1', 'desenho', 'Investigação de ateliê · primeira versão', 'Nos primeiros 10 minutos, repita a pose da mão de outro ângulo. Escolha um motivo e uma pergunta visual, retome uma decisão de composição, faça duas miniaturas e desenvolva uma.', 60),
    ('plano-atelie-2', 'desenho', 'Investigação de ateliê · segunda versão', 'Mude uma decisão, como o recorte. Compare as duas versões lado a lado e anote o efeito observado e a ordem em que quer apresentá-las.', 60),
    ('plano-critica', 'desenho', 'Apresentação e crítica', 'Apresente os dois desenhos e pergunte o que chama a atenção primeiro. Registre uma observação e escolha uma mudança para testar. Se estiver só, grave e reveja no dia seguinte.', 60),
    ('plano-transferencia', 'desenho', 'Revisão e transferência', 'Aplique o recurso visual da série a outro tema. Marque onde aparece o efeito esperado e só depois abra os desenhos anteriores para comparar.', 10);

INSERT INTO study_schedule (study_date, exercise_id) VALUES
    ('2027-01-04', 'plano-contorno'),
    ('2027-01-07', 'plano-volume'),
    ('2027-01-11', 'plano-cor'),
    ('2027-01-14', 'plano-composicao'),
    ('2027-01-18', 'plano-figura'),
    ('2027-01-21', 'plano-atelie-1'),
    ('2027-01-25', 'plano-atelie-2'),
    ('2027-01-28', 'plano-critica'),
    ('2027-02-04', 'plano-transferencia');

PRAGMA user_version = 6;
