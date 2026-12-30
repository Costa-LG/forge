-- A transação e a verificação de reaplicação pertencem ao importador.

-- O catálogo anterior pode ter conclusões e sessões vinculadas.
UPDATE curricula SET archived=1
 WHERE topic_id='desenho' AND id IN ('des-forge','des-usp','des-ou','des-uk');

INSERT INTO topics (id, name, description, bibliographic_references) VALUES
    ('desenho', 'Desenho', 'Do contorno observado à apresentação de uma série própria. Os fundamentos da CAFA, as oficinas da Faculdade de Educação da Universidade de Tóquio e a investigação de ateliê do RCA orientam o percurso.', 'https://www.cafa.edu.cn/st/2018/10319459.htm · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026 · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf')
ON CONFLICT (id) DO UPDATE SET
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO curricula (id, topic_id, name, kind, institution, country, version, bibliographic_references) VALUES
    ('des-mapa', 'desenho', 'Percurso de desenho', 'forge', 'Forge', NULL, '2026', 'Plano Forge elaborado com o agente aprendizagem a partir das três grades de origem.'),
    ('des-cafa', 'desenho', 'Fundamentos da forma · 造型学院基础部', 'source', 'Central Academy of Fine Arts', 'China', 'Perfil de 2018 e curso de Ye Nan publicado em 2020', 'https://www.cafa.edu.cn/st/2018/10319459.htm · https://www.cafa.edu.cn/st/2020/90120374.htm'),
    ('des-utokyo', 'desenho', 'Pintura e expressão plástica · 09269927', 'source', 'The University of Tokyo', 'Japão', '2026 · A1/A2', 'https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-rca', 'desenho', 'Painting MA', 'source', 'Royal College of Art', 'Reino Unido', '2026/27', 'https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf')
ON CONFLICT (id) DO UPDATE SET
    topic_id = excluded.topic_id,
    name = excluded.name,
    kind = excluded.kind,
    institution = excluded.institution,
    country = excluded.country,
    version = excluded.version,
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO subjects (id, curriculum_id, name, position, period, description, bibliographic_references) VALUES
    ('des-cafa-argila', 'des-cafa', '泥塑', 1, '1º ano', 'Modelagem em argila para estudar forma e espaço.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-desenho', 'des-cafa', '素描', 2, '1º ano', 'Desenho de observação do conjunto e construção da forma.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-caligrafia', 'des-cafa', '书法', 3, '1º ano', 'Caligrafia, listada no núcleo anual.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-linha', 'des-cafa', '线描', 4, '1º ano', 'Desenho linear da figura na tradição chinesa do baimiao.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-design', 'des-cafa', '设计认知基础', 5, '1º ano', 'Introdução ao pensamento em design e arquitetura.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-anatomia', 'des-cafa', '解剖与透视造型', 6, '1º ano', 'Anatomia e perspectiva aplicadas à representação.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-cor', 'des-cafa', '色彩', 7, '1º ano', 'Observação das relações de cor na construção da forma.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-criacao', 'des-cafa', '创作基础', 8, '1º ano', 'Trabalho de observação e expressão a partir da realidade social.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-atelier', 'des-cafa', '素描教学基础', 9, 'Curso público complementar, 2019/20', 'Curso de Ye Nan sobre materiais, natureza-morta, figura e criação. Na parte prática, cada estudante organiza seus objetos e desenha a partir da observação.', 'CAFA, curso do departamento de fundamentos e relato de Ye Nan · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-cafa-studio1', 'des-cafa', '素描 · 油画系第一工作室', 10, '2º e 3º anos, 2020', 'No ateliê de Xia Libin, duas pranchas de 520 × 368 mm trazem autorretrato e estudo de mãos e pés. O trabalho de casa reúne dez esboços de si ou de familiares em formato livre.', 'CAFA ART INFO, Xia Libin, Methods and Requirements · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-rca-posicao', 'des-rca', 'Positioning Painting', 1, 'Term 1', 'Situar a prática em relação a uma pergunta e experimentar modos de trabalhar. Unidade obrigatória de 45 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Positioning Painting · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-across', 'des-rca', 'AcrossRCA', 2, 'Term 1', 'Investigar uma questão compartilhada em equipe interdisciplinar. Unidade obrigatória de 15 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, AcrossRCA · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-urgency', 'des-rca', 'Urgency of the Arts', 3, 'Term 2', 'Relacionar práticas e debates sociopolíticos em oficinas e discussões. Unidade obrigatória de 15 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Urgency of the Arts · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-core', 'des-rca', 'Core Skills', 4, 'Term 2', 'Examinar as consequências éticas das escolhas de apresentação e circulação. Unidade obrigatória de 15 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Core Skills · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-focus', 'des-rca', 'Painting in Focus', 5, 'Term 2', 'Aprofundar uma investigação material e apresentar oralmente o trabalho. Unidade obrigatória de 30 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-irp', 'des-rca', 'Independent Research Project', 6, 'Term 3', 'Produzir um conjunto de obras, refletir sobre sua contribuição e prepará-lo para exposição pública. Unidade obrigatória de 60 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-ut-oficina', 'des-utokyo', '絵画と造形のアート表現演習', 1, 'A1/A2', 'Oficina de expressão pictórica e plástica com pastel oleoso, tinta e argila. São 13 encontros práticos de graduação na Faculdade de Educação.', 'UTokyo, 09269927, 授業計画 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-observar', 'des-mapa', 'Observação e contorno', 1, 'Fundamentos', 'Copie o contorno por observação antes de usar o decalque. Marque onde a direção ou a proporção se perdeu. Retome outro contorno na sessão seguinte.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-valores', 'des-mapa', 'Valores e volume', 2, 'Fundamentos', 'Trabalhe do conjunto para as massas claras e escuras. Compare o lado iluminado com a sombra. Depois de um intervalo, veja se conserva a leitura do volume ao trocar a fruta por um legume.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-cor', 'des-mapa', 'Cor observada', 3, 'Explorações', 'Reproduza cores de um objeto natural e compare as amostras ao lado dele sob a mesma luz. Em outra sessão, procure uma relação parecida em outro objeto.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-compor', 'des-mapa', 'Composição', 4, 'Explorações', 'Explore números como formas ou reorganize texturas em colagem. Compare duas disposições e indique o ponto que primeiro atrai seu olhar. Retome com outras formas.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-figura', 'des-mapa', 'Figura humana', 5, 'Explorações', 'Observe primeiro a pose da mão. Compare a direção dos dedos com o pulso, corrija uma inclinação e tente outro ângulo. Para ampliar o estudo, desenhe a figura inteira.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-investigar', 'des-mapa', 'Investigação de ateliê', 6, 'Projeto', 'Escolha uma pergunta visual e produza uma pequena série. Mude uma decisão entre estudos e guarde as versões para explicar o que descobriu.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-apresentar', 'des-mapa', 'Apresentação e crítica', 7, 'Projeto', 'Apresente a série, sua pergunta e uma mudança visível entre versões. Se houver um ouvinte, registre o que ele percebeu antes de explicar a intenção. Retome uma decisão após a conversa.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.')
ON CONFLICT (id) DO UPDATE SET
    curriculum_id = excluded.curriculum_id,
    name = excluded.name,
    position = excluded.position,
    period = excluded.period,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO subject_origins (subject_id, origin_id, bibliographic_references) VALUES
    ('des-mapa-observar', 'des-cafa-linha', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-observar', 'des-cafa-desenho', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-valores', 'des-cafa-desenho', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-valores', 'des-cafa-atelier', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-valores', 'des-ut-oficina', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-cor', 'des-ut-oficina', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-cor', 'des-cafa-cor', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-compor', 'des-ut-oficina', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-compor', 'des-cafa-atelier', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-figura', 'des-cafa-atelier', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-figura', 'des-cafa-anatomia', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-figura', 'des-cafa-linha', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-figura', 'des-cafa-studio1', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-investigar', 'des-rca-posicao', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-investigar', 'des-rca-irp', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-apresentar', 'des-rca-focus', 'Contribuição curricular descrita no inventário do tópico.'),
    ('des-mapa-apresentar', 'des-rca-irp', 'Contribuição curricular descrita no inventário do tópico.')
ON CONFLICT (subject_id, origin_id) DO UPDATE SET
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO skills (catalog_key, name, description, bibliographic_references) VALUES
    ('des-contorno', 'Conferir a forma de um contorno', 'Comparar uma linha observada com a desenhada e localizar divergências de proporção e curvatura.', 'John Ruskin, The Elements of Drawing, carta I, exercício II, §§11–12 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — Comparar uma linha observada com a desenhada e localizar divergências de proporção e curvatura.'),
    ('des-tom', 'Distinguir massas de luz e sombra', 'Agrupar o que se vê em luz, meio-tom e sombra para representar o volume.', 'Harold Speed, The Practice and Science of Drawing, cap. IX, pp. 110–114 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm — Agrupar o que se vê em luz, meio-tom e sombra para representar o volume.'),
    ('des-cor', 'Relacionar as cores de um motivo', 'Comparar valores de cor preservando a relação de claro e escuro entre áreas.', 'John Ruskin, The Elements of Drawing, carta III, §§234–238 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — Comparar valores de cor preservando a relação de claro e escuro entre áreas.'),
    ('des-foco', 'Distribuir o peso visual entre formas', 'Escolher o elemento dominante e organizar as formas ao redor dele.', 'John Ruskin, The Elements of Drawing, carta III, §§193–194 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — Escolher o elemento dominante e organizar as formas ao redor dele.'),
    ('des-estrutura', 'Ler a estrutura da figura em movimento', 'Reconhecer marcos ósseos e relacionar a estrutura à ação do corpo.', 'Harold Speed, The Practice and Science of Drawing, cap. IX, pp. 122–123 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm — Reconhecer marcos ósseos e relacionar a estrutura à ação do corpo.'),
    ('des-analise', 'Explicar uma escolha visual da obra', 'Distinguir descrição e interpretação ao apontar como uma escolha formal contribui para o sentido.', 'Jeffrey LeMieux, Rita Tekippe e Pamela J. Sachant, Introduction to Art: Design, Context, and Meaning, cap. 4, §§4.2–4.3 · https://web.ung.edu/media/university-press/Introduction%20to%20Art-082817.pdf#page=100 — Distinguir descrição e interpretação ao apontar como uma escolha formal contribui para o sentido.')
ON CONFLICT (catalog_key) DO UPDATE SET
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO exercises (id, topic_id, name, description, bibliographic_references) VALUES
    ('des-botanica', 'desenho', 'Curvas de uma estampa botânica', 'Copie a lápis o contorno de uma folha ou flor de uma estampa. Faça um decalque do original, sobreponha à cópia, corrija e passe a pena com pressão uniforme.', 'John Ruskin, The Elements of Drawing, carta I, exercício II, §§11–12 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm'),
    ('des-objetos-cafa', 'desenho', 'Natureza-morta em preto, branco e cinza', 'Escolha e disponha os objetos da sua natureza-morta. Observe o arranjo e desenhe suas relações de claro, cinza e escuro.', 'CAFA, Ye Nan, 素描教学基础, atividades presenciais e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-fruta-ut', 'desenho', 'Volume de uma fruta', 'Explore uma fruta pelos sentidos e represente seu volume no plano. Na oficina, a turma utiliza pastel oleoso e caderno A4 ou B4.', 'UTokyo, 09269927, 授業計画, encontro 3 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-legume-ut', 'desenho', 'Volume de um legume', 'Observe um legume e desenhe-o pelo procedimento de representação do volume praticado no estudo da fruta.', 'UTokyo, 09269927, 授業計画, encontro 12 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-cores-ut', 'desenho', 'Cores de um objeto natural', 'Escolha um elemento natural, observe as cores que consegue distinguir e produza essas cores com seu material.', 'UTokyo, 09269927, 授業計画, encontro 6 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-numeros-ut', 'desenho', 'Números como formas', 'Observe o formato dos algarismos e use essas formas para construir uma composição.', 'UTokyo, 09269927, 授業計画, encontro 8 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-texturas-ut', 'desenho', 'Colagem por frotagem', 'Explore pelo tato as superfícies de objetos próximos. Recolha suas texturas por fricção no papel e componha com os fragmentos obtidos.', 'UTokyo, 09269927, 授業計画, encontro 9 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-modelo-cafa', 'desenho', 'Estrutura da figura em pose', 'Desenhe a figura do modelo por observação. Estude as relações entre estrutura anatômica e pose no desenho do conjunto.', 'CAFA, Ye Nan, 素描教学基础, atividades presenciais e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-maos-pes-cafa', 'desenho', 'Estrutura das mãos e dos pés', 'Observe e desenhe a estrutura das extremidades. Na turma a prancha de mãos e pés mede 520 × 368 mm. Para iniciar no caderno, o Forge recorta o estudo para uma das suas mãos.', 'CAFA, Xia Libin, Methods and Requirements, item 2 · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-serie-rca', 'desenho', 'Conjunto autoral para apresentação', 'Produza um conjunto de trabalhos que investigue uma questão da sua prática e prepare-o para ser apresentado. No mestrado o conjunto é desenvolvido para exposição pública. No Forge, reúna uma pequena série de desenhos.', 'RCA, Painting MA 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-fala-rca', 'desenho', 'Apresentação oral da pesquisa', 'Apresente oralmente seu trabalho e a pesquisa que orientou suas escolhas. No Forge, use a série de desenhos realizada no tópico de investigação de ateliê.', 'RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf')
ON CONFLICT (id) DO UPDATE SET
    topic_id = excluded.topic_id,
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO subject_exercises (subject_id, exercise_id, required, bibliographic_references) VALUES
    ('des-mapa-observar', 'des-botanica', 1, 'John Ruskin, The Elements of Drawing, carta I, exercício II, §§11–12 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm'),
    ('des-mapa-valores', 'des-objetos-cafa', 1, 'CAFA, Ye Nan, 素描教学基础, atividades presenciais e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-cafa-atelier', 'des-objetos-cafa', NULL, 'CAFA, Ye Nan, 素描教学基础, atividades presenciais e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-mapa-valores', 'des-fruta-ut', 1, 'UTokyo, 09269927, 授業計画, encontro 3 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-fruta-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 3 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-valores', 'des-legume-ut', 0, 'UTokyo, 09269927, 授業計画, encontro 12 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-legume-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 12 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-cor', 'des-cores-ut', 1, 'UTokyo, 09269927, 授業計画, encontro 6 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-cores-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 6 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-compor', 'des-numeros-ut', 0, 'UTokyo, 09269927, 授業計画, encontro 8 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-numeros-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 8 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-compor', 'des-texturas-ut', 1, 'UTokyo, 09269927, 授業計画, encontro 9 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-texturas-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 9 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-figura', 'des-modelo-cafa', 0, 'CAFA, Ye Nan, 素描教学基础, atividades presenciais e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-cafa-atelier', 'des-modelo-cafa', NULL, 'CAFA, Ye Nan, 素描教学基础, atividades presenciais e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-mapa-figura', 'des-maos-pes-cafa', 1, 'Recorte do Forge · CAFA, Xia Libin, Methods and Requirements, item 2 · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-cafa-studio1', 'des-maos-pes-cafa', NULL, 'CAFA, Xia Libin, Methods and Requirements, item 2 · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-mapa-investigar', 'des-serie-rca', 1, 'Redução de escala do Forge · RCA, Painting MA 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-irp', 'des-serie-rca', NULL, 'RCA, Painting MA 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-mapa-apresentar', 'des-fala-rca', 1, 'Adaptação do Forge à série pessoal · RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-focus', 'des-fala-rca', NULL, 'RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf')
ON CONFLICT (subject_id, exercise_id) DO UPDATE SET
    required = excluded.required,
    bibliographic_references = excluded.bibliographic_references;

-- A seta indica onde reaplicar uma habilidade durante a prática.
WITH links (parent_key, child_key, reference) AS (VALUES
    ('des-contorno', 'des-estrutura', 'Plano de estudos do Forge, sessões 1 e 5: retome a conferência de inclinações e proporções do contorno ao desenhar a estrutura da mão.'),
    ('des-tom', 'des-cor', 'Plano de estudos do Forge, sessões 2 e 3: retome a comparação de claro e escuro para distinguir a luminosidade das amostras de cor.'),
    ('des-tom', 'des-foco', 'Plano de estudos do Forge, sessões 2 e 4: use o contraste entre massas claras e escuras para testar qual área da composição chama atenção primeiro.'),
    ('des-cor', 'des-analise', 'Plano de estudos do Forge, sessões 3 e 6–8: se a investigação retomar um estudo de cor, descreva a relação entre as cores que mudou e explique seu efeito na série.'),
    ('des-foco', 'des-analise', 'Plano de estudos do Forge, sessões 4 e 6–8: retome uma escolha de composição na série e explique onde ela leva o olhar em cada versão.'),
    ('des-estrutura', 'des-analise', 'Plano de estudos do Forge, sessões 5 e 6–8: se a investigação usar o desenho da mão, explique que partes da estrutura preservam o gesto quando o recorte muda.')
)
INSERT INTO skill_relations (parent_skill_id, child_skill_id, bibliographic_references)
SELECT parent.id, child.id, links.reference FROM links
JOIN skills parent ON parent.catalog_key = links.parent_key
JOIN skills child ON child.catalog_key = links.child_key
WHERE true
ON CONFLICT (parent_skill_id, child_skill_id) DO UPDATE SET
    bibliographic_references = excluded.bibliographic_references;

WITH links (item, skill) AS (VALUES
    ('des-botanica', 'des-contorno'),
    ('des-cores-ut', 'des-cor'),
    ('des-fala-rca', 'des-analise'),
    ('des-fruta-ut', 'des-tom'),
    ('des-legume-ut', 'des-tom'),
    ('des-maos-pes-cafa', 'des-estrutura'),
    ('des-modelo-cafa', 'des-estrutura'),
    ('des-numeros-ut', 'des-foco'),
    ('des-objetos-cafa', 'des-tom'),
    ('des-serie-rca', 'des-analise'),
    ('des-texturas-ut', 'des-foco')
)
INSERT INTO skill_exercises (exercise_id, skill_id)
SELECT links.item, skills.id FROM links JOIN skills ON skills.catalog_key = links.skill
WHERE true
ON CONFLICT (exercise_id, skill_id) DO NOTHING;

WITH links (item, skill) AS (VALUES
    ('des-cafa-atelier', 'des-estrutura'),
    ('des-cafa-atelier', 'des-tom'),
    ('des-cafa-studio1', 'des-estrutura'),
    ('des-mapa-apresentar', 'des-analise'),
    ('des-mapa-compor', 'des-foco'),
    ('des-mapa-cor', 'des-cor'),
    ('des-mapa-figura', 'des-estrutura'),
    ('des-mapa-investigar', 'des-analise'),
    ('des-mapa-observar', 'des-contorno'),
    ('des-mapa-valores', 'des-tom'),
    ('des-rca-focus', 'des-analise'),
    ('des-rca-irp', 'des-analise'),
    ('des-ut-oficina', 'des-cor'),
    ('des-ut-oficina', 'des-foco'),
    ('des-ut-oficina', 'des-tom')
)
INSERT INTO subject_skills (subject_id, skill_id)
SELECT links.item, skills.id FROM links JOIN skills ON skills.catalog_key = links.skill
WHERE true
ON CONFLICT (subject_id, skill_id) DO NOTHING;

INSERT INTO prerequisites (subject_id, requires_id, author, reason, bibliographic_references) VALUES
    ('des-mapa-apresentar', 'des-mapa-investigar', 'Forge', 'A apresentação oral deste percurso analisa a série própria. É preciso produzir os trabalhos e identificar uma decisão visual para poder mostrá-la durante a fala.', 'Jeffrey LeMieux, Rita Tekippe e Pamela J. Sachant, Introduction to Art: Design, Context, and Meaning, cap. 4, §§4.2–4.3 · https://web.ung.edu/media/university-press/Introduction%20to%20Art-082817.pdf#page=100 · RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf')
ON CONFLICT (subject_id, requires_id) DO UPDATE SET
    author = excluded.author,
    reason = excluded.reason,
    bibliographic_references = excluded.bibliographic_references;
