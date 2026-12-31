INSERT INTO exercises (id, topic_id, name, description, estimated_minutes) VALUES
    ('plano-aquecimento-silhueta', 'desenho', 'Silhueta de um objeto', 'Escolha um objeto simples e desenhe apenas seu contorno externo. Compare com o objeto e marque onde a silhueta fica mais larga. Corrija um desvio que altere a forma.', 10),
    ('plano-aquecimento-curvas', 'desenho', 'Curvas de uma folha', 'Desenhe o contorno de uma folha. Antes de corrigir, marque onde a curva muda de direção. Compare com a folha e redesenhe a curva que mais se afastou do modelo.', 10),
    ('plano-aquecimento-proporcao', 'desenho', 'Proporção de uma xícara', 'Esboce uma xícara de frente e estime quantas larguras cabem na altura do corpo. Confira essa relação com um lápis e ajuste o desenho se precisar.', 10),
    ('plano-aquecimento-sombra', 'desenho', 'Luz e sombra em dois valores', 'Coloque uma fruta sob luz lateral. Faça uma miniatura com papel branco e uma única mancha escura. Confira onde começa a maior área de sombra e corrija uma borda.', 10);

INSERT INTO study_schedule (study_date, exercise_id) VALUES
    ('2026-12-31', 'plano-aquecimento-silhueta'),
    ('2027-01-01', 'plano-aquecimento-curvas'),
    ('2027-01-02', 'plano-aquecimento-proporcao'),
    ('2027-01-03', 'plano-aquecimento-sombra')
ON CONFLICT(study_date) DO NOTHING;

PRAGMA user_version = 11;
