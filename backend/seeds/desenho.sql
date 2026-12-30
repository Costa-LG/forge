-- A transação e a verificação de reaplicação pertencem ao importador.

-- O catálogo anterior pode ter conclusões e sessões vinculadas.
UPDATE curricula SET archived=1
 WHERE topic_id='desenho' AND id IN ('des-forge','des-usp','des-ou','des-uk');

INSERT INTO topics (id, name, description, bibliographic_references, image_url) VALUES
    ('desenho', 'Desenho', 'Do contorno observado à apresentação de uma série própria. Os fundamentos da CAFA, as oficinas da Faculdade de Educação da Universidade de Tóquio e a investigação de ateliê do RCA orientam o percurso. Amplie os estudos com as propostas de David DeRoche, Alvaro Arteaga e Paulina Maciel.', 'https://www.cafa.edu.cn/st/2018/10319459.htm · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026 · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf · https://openoregon.pressbooks.pub/drawing/ · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP-37113-001.jpg')
ON CONFLICT (id) DO UPDATE SET
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references,
    image_url = excluded.image_url;

INSERT INTO curricula (id, topic_id, name, kind, institution, country, version, bibliographic_references) VALUES
    ('des-mapa', 'desenho', 'Percurso de desenho', 'forge', 'Forge', NULL, '2026', 'O percurso do Forge reúne três programas universitários, um manual aberto e dois cursos de desenho.'),
    ('des-cafa', 'desenho', 'Fundamentos da forma · 造型学院基础部', 'source', 'Central Academy of Fine Arts', 'China', 'Perfil de 2018 e curso de Ye Nan publicado em 2020', 'https://www.cafa.edu.cn/st/2018/10319459.htm · https://www.cafa.edu.cn/st/2020/90120374.htm'),
    ('des-utokyo', 'desenho', 'Pintura e expressão plástica · 09269927', 'source', 'The University of Tokyo', 'Japão', '2026 · A1/A2', 'https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-deroche', 'desenho', 'Drawing is Seeing · manual de iniciação', 'source', 'Open Oregon Educational Resources', 'Estados Unidos', '2022', 'David DeRoche, Drawing is Seeing, 2022 · https://openoregon.pressbooks.pub/drawing/'),
    ('des-rca', 'desenho', 'Painting MA', 'source', 'Royal College of Art', 'Reino Unido', '2026/27', 'https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-arteaga', 'desenho', 'Técnicas de dibujo para principiantes: trabaja la observación', 'source', 'Domestika · Alvaro Arteaga', NULL, 'Curso online 3123 · iniciante · 18 aulas', 'https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-maciel', 'desenho', 'Cuaderno botánico en acuarela', 'source', 'Domestika · Paulina Maciel', NULL, 'Curso online 732 · iniciante · 15 aulas', 'https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela')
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
    ('des-cafa-desenho', 'des-cafa', '素描', 2, '1º ano', 'Estudo da forma a partir da observação do conjunto.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-caligrafia', 'des-cafa', '书法', 3, '1º ano', 'Caligrafia chinesa. O programa anual não detalha as atividades.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-linha', 'des-cafa', '线描', 4, '1º ano', 'Desenho da figura humana na tradição chinesa do baimiao, que usa a linha para definir as formas.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-design', 'des-cafa', '设计认知基础', 5, '1º ano', 'Introdução ao pensamento em design e arquitetura.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-anatomia', 'des-cafa', '解剖与透视造型', 6, '1º ano', 'Anatomia e perspectiva aplicadas à representação.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-cor', 'des-cafa', '色彩', 7, '1º ano', 'Observação das relações de cor na construção da forma.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-criacao', 'des-cafa', '创作基础', 8, '1º ano', 'Observação da realidade social chinesa e expressão das impressões do estudante em uma obra.', 'CAFA, 造型学院基础部, lista anual de disciplinas · https://www.cafa.edu.cn/st/2018/10319459.htm'),
    ('des-cafa-atelier', 'des-cafa', '素描教学基础', 9, 'Curso aberto lançado em 2019', 'Curso de Ye Nan sobre materiais, natureza-morta, figura e criação. Na parte prática, cada estudante organiza seus objetos e desenha a partir da observação.', 'CAFA, curso do departamento de fundamentos e relato de Ye Nan · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-cafa-studio1', 'des-cafa', '素描 · 油画系第一工作室', 10, '2º e 3º anos, 2020', 'O ateliê de Xia Libin propõe um autorretrato e um estudo de mãos e pés, ambos em papel de 520 × 368 mm. Em casa, cada estudante faz dez esboços de si ou de familiares, em formato livre.', 'CAFA ART INFO, Xia Libin, Methods and Requirements · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-deroche-1', 'des-deroche', 'Introduction', 1, 'Capítulo 1', 'Avaliar o próprio desenho antes de iniciar o percurso, com estudos da mão, de um cômodo e do rosto.', 'David DeRoche, Drawing is Seeing, 2022, cap. 1 · https://openoregon.pressbooks.pub/drawing/part/main-body/'),
    ('des-deroche-2', 'des-deroche', 'Drawing Materials', 2, 'Capítulo 2', 'Identificar os materiais de desenho e escolher quando usar cada um.', 'David DeRoche, Drawing is Seeing, 2022, cap. 2 · https://openoregon.pressbooks.pub/drawing/part/chapter-1/'),
    ('des-deroche-3', 'des-deroche', 'Getting Started', 3, 'Capítulo 3', 'Variar a maneira de segurar o lápis e o movimento do braço ao traçar círculos, elipses e sólidos.', 'David DeRoche, Drawing is Seeing, 2022, cap. 3 · https://openoregon.pressbooks.pub/drawing/part/chapter-3/'),
    ('des-deroche-4', 'des-deroche', 'Training Your Eye or "Seeing"', 4, 'Capítulo 4', 'Comparar medidas com uma unidade tirada da própria imagem, verificar alinhamentos e identificar os espaços entre os objetos.', 'David DeRoche, Drawing is Seeing, 2022, cap. 4 · https://openoregon.pressbooks.pub/drawing/part/chapter-4-measuring-your-subject/'),
    ('des-deroche-5', 'des-deroche', 'The Drawing Process', 5, 'Capítulo 5', 'Aplicar a observação de proporções e ângulos ao desenho linear de objetos.', 'David DeRoche, Drawing is Seeing, 2022, cap. 5 · https://openoregon.pressbooks.pub/drawing/part/lasdjfas/'),
    ('des-deroche-6', 'des-deroche', 'Shading', 6, 'Capítulo 6', 'Estudar a luz sobre os volumes e variar a técnica de sombreamento com hachuras, traços soltos e esfuminho.', 'David DeRoche, Drawing is Seeing, 2022, cap. 6 · https://openoregon.pressbooks.pub/drawing/part/chapter-4-shading/'),
    ('des-deroche-7', 'des-deroche', 'Perspective', 7, 'Capítulo 7', 'Representar a profundidade de ambientes internos com um ou dois pontos de fuga. Passar da referência fotográfica para a observação de um espaço real.', 'David DeRoche, Drawing is Seeing, 2022, cap. 7 · https://openoregon.pressbooks.pub/drawing/part/chapter-6-perspective/'),
    ('des-deroche-8', 'des-deroche', 'Elaborate Still Life', 8, 'Capítulo 8', 'Testar arranjos em pequenos esboços antes de desenhar a natureza-morta.', 'David DeRoche, Drawing is Seeing, 2022, cap. 8 · https://openoregon.pressbooks.pub/drawing/part/chapter-5-basic-still-life/'),
    ('des-deroche-9', 'des-deroche', 'Human Profile and Portrait', 9, 'Capítulo 9', 'Construir um perfil e um autorretrato com guias de proporção.', 'David DeRoche, Drawing is Seeing, 2022, cap. 9 · https://openoregon.pressbooks.pub/drawing/part/chapter-8-human-profile-and-portrait/'),
    ('des-deroche-10', 'des-deroche', 'Large Drawing of Choice', 10, 'Capítulo 10', 'Escolher o tema e aplicar as técnicas do livro em um desenho de página inteira.', 'David DeRoche, Drawing is Seeing, 2022, cap. 10 · https://openoregon.pressbooks.pub/drawing/part/chapter-9-figures/'),
    ('des-deroche-11', 'des-deroche', 'Large Drawing of Choice #2', 11, 'Capítulo 11', 'Desenvolver outro desenho de página inteira com sombras, a partir de observação direta ou de uma fotografia.', 'David DeRoche, Drawing is Seeing, 2022, cap. 11 · https://openoregon.pressbooks.pub/drawing/part/chapter-10-finding-your-flair/'),
    ('des-rca-posicao', 'des-rca', 'Positioning Painting', 1, 'Term 1', 'Investigar o que motiva a escolha do tema, da forma e da técnica e experimentar novas maneiras de pintar. Unidade obrigatória de 45 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Positioning Painting · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-across', 'des-rca', 'AcrossRCA', 2, 'Term 1', 'Desenvolver um projeto em equipe com estudantes de outros cursos, experimentando e discutindo ideias em conjunto. Unidade obrigatória de 15 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, AcrossRCA · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-urgency', 'des-rca', 'Urgency of the Arts', 3, 'Term 2', 'Discutir em oficinas como as práticas artísticas dialogam com questões sociais e políticas contemporâneas. Unidade obrigatória de 15 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Urgency of the Arts · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-core', 'des-rca', 'Core Skills', 4, 'Term 2', 'Examinar como a escolha de onde e como expor uma obra afeta a inclusão do público e a sustentabilidade. Unidade obrigatória de 15 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Core Skills · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-focus', 'des-rca', 'Painting in Focus', 5, 'Term 2', 'Aprofundar a pesquisa com materiais e apresentar oralmente o trabalho e o processo de criação. Unidade obrigatória de 30 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-irp', 'des-rca', 'Independent Research Project', 6, 'Term 3', 'Produzir um conjunto de obras, refletir sobre sua contribuição e prepará-lo para exposição pública. Unidade obrigatória de 60 créditos britânicos.', 'RCA, Programme Specification 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-ut-oficina', 'des-utokyo', '絵画と造形のアート表現演習', 1, 'A1/A2', 'Oficina de pintura, modelagem e comunicação pela arte. Em 13 encontros, os estudantes da Faculdade de Educação exploram giz pastel oleoso, tinta e argila e conversam sobre as obras.', 'UTokyo, 09269927, 授業計画 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-observar', 'des-mapa', 'Observação e contorno', 1, 'Fundamentos', 'Copie o contorno a olho e só depois confira com um decalque. Marque as diferenças de direção e proporção. Na sessão seguinte, tente outra forma.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-valores', 'des-mapa', 'Valores e volume', 2, 'Fundamentos', 'Observe o conjunto e separe as grandes áreas de luz, meio-tom e sombra. Uma semana depois, troque a fruta por um legume e veja se consegue sugerir o volume sob a mesma luz.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-cor', 'des-mapa', 'Cor observada', 3, 'Explorações', 'Reproduza as cores de um elemento da natureza. Sob a mesma luz, compare cada amostra com o original. Na próxima sessão, observe como os tons variam em outro objeto.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-compor', 'des-mapa', 'Composição', 4, 'Explorações', 'Organize as texturas de uma colagem de duas maneiras e observe onde o olhar se detém primeiro. Para experimentar outras formas, faça uma composição com algarismos.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-figura', 'des-mapa', 'Figura humana', 5, 'Explorações', 'Observe a posição da mão e a direção dos dedos em relação ao punho. Confira uma inclinação no desenho e tente outro ângulo. Para ampliar o estudo, desenhe a figura inteira.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-investigar', 'des-mapa', 'Investigação de ateliê', 6, 'Projeto', 'Escolha uma pergunta que possa explorar em dois desenhos. Como o enquadramento muda o gesto de uma mão, por exemplo? Guarde as duas versões para mostrar o que descobriu.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-apresentar', 'des-mapa', 'Apresentação e crítica', 7, 'Projeto', 'Mostre sua série e explique o efeito de uma mudança entre as versões. Compare a sua leitura com a de outra pessoa. Se estiver sozinho, grave a apresentação e volte a ouvi-la no dia seguinte.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-arteaga-1', 'des-arteaga', 'Introducción', 1, 'U1', 'Apresentação do ilustrador e de suas referências.', 'Alvaro Arteaga, Contenido, U1 · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-arteaga-2', 'des-arteaga', 'Empezamos a dibujar', 2, 'U2', 'Escolha de ferramentas e caderno de desenho. Exercícios para soltar a mão.', 'Alvaro Arteaga, Contenido, U2 · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-arteaga-3', 'des-arteaga', 'Entrenar el ojo y la mano', 3, 'U3', 'Desenho de contorno em duas aulas e aplicação de texturas para distinguir tons.', 'Alvaro Arteaga, Contenido, U3 · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-arteaga-4', 'des-arteaga', 'La tinta y el achurado', 4, 'U4', 'Hachura a tinta. Estudo de traços de outros artistas, desenho da mão e uso de fotografia como referência.', 'Alvaro Arteaga, Contenido, U4 · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-arteaga-5', 'des-arteaga', 'De grafito, aguada y técnicas mixtas', 5, 'U5', 'Grafite, caneta esferográfica e aguada de tinta. Composição com técnicas mistas.', 'Alvaro Arteaga, Contenido, U5 · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-arteaga-6', 'des-arteaga', 'Proyecto final', 6, 'PF', 'Preencher um caderno de desenhos com hachuras, explorando grafite, tinta e caneta esferográfica.', 'Alvaro Arteaga, Contenido, PF · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-maciel-1', 'des-maciel', 'Introducción', 1, 'U1', 'Conhecer diários ilustrados e observar como os artistas registram o que veem.', 'Paulina Maciel, Contenidos, U1 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-maciel-2', 'des-maciel', '¡Aquí empezamos!', 2, 'U2', 'Escolher materiais para desenhar ao ar livre e misturar pigmentos para criar uma paleta de aquarela.', 'Paulina Maciel, Contenidos, U2 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-maciel-3', 'des-maciel', 'Primero la técnica', 3, 'U3', 'Praticar com grafite, pena e aquarela antes de começar o diário.', 'Paulina Maciel, Contenidos, U3 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-maciel-4', 'des-maciel', 'Ilustra en tu diario', 4, 'U4', 'Representar uma folha em grisalha e uma árvore em aquarela. Estudar o volume de um fruto em grafite antes de pintá-lo em aquarela. Combinar pena e aquarela para desenhar cogumelos e usar lápis e aquarela para representar uma flor.', 'Paulina Maciel, Contenidos, U4 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-maciel-5', 'des-maciel', 'Proyecto final', 5, 'PF', 'Iniciar um diário de campo ilustrado com desenhos de observação e anotações à mão.', 'Paulina Maciel, Contenidos, PF · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela')
ON CONFLICT (id) DO UPDATE SET
    curriculum_id = excluded.curriculum_id,
    name = excluded.name,
    position = excluded.position,
    period = excluded.period,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO subject_origins (subject_id, origin_id, bibliographic_references) VALUES
    ('des-mapa-observar', 'des-deroche-4', 'DeRoche, cap. 4, exercícios 4.4 e 4.5. Compare as proporções e observe a forma dos espaços vazios.'),
    ('des-mapa-compor', 'des-deroche-7', 'DeRoche, cap. 7, exercícios 7.1 e 7.2. A posição do horizonte e o tamanho da parede de fundo alteram o enquadramento do interior.'),
    ('des-mapa-observar', 'des-cafa-linha', 'CAFA, 线描. O estudo da figura por meio da linha orienta a atenção às curvas. A cópia botânica vem de Ruskin.'),
    ('des-mapa-observar', 'des-cafa-desenho', 'CAFA, 素描. Observar a forma como um todo ajuda a conferir as proporções do contorno.'),
    ('des-mapa-valores', 'des-cafa-desenho', 'CAFA, 素描. A observação do conjunto orienta a comparação entre áreas claras e escuras.'),
    ('des-mapa-valores', 'des-cafa-atelier', 'Ye Nan, 素描教学基础, cap. 3. A natureza-morta trabalha relações entre preto, branco e cinza.'),
    ('des-mapa-valores', 'des-ut-oficina', 'UTokyo, 09269927, encontros 3 e 12. Representação do volume de uma fruta e de um legume.'),
    ('des-mapa-cor', 'des-ut-oficina', 'UTokyo, 09269927, encontro 6. Observação e reprodução de cores encontradas na natureza.'),
    ('des-mapa-cor', 'des-cafa-cor', 'CAFA, 色彩. A disciplina relaciona a observação das cores à construção da forma.'),
    ('des-mapa-compor', 'des-ut-oficina', 'UTokyo, 09269927, encontros 8 e 9. Composições com algarismos e com texturas obtidas por frotagem.'),
    ('des-mapa-compor', 'des-cafa-atelier', 'Ye Nan, 素描教学基础, aula 3.3. Organização das formas na natureza-morta.'),
    ('des-mapa-figura', 'des-cafa-atelier', 'Ye Nan, 素描教学基础. Desenho de modelo vivo com atenção à estrutura anatômica.'),
    ('des-mapa-figura', 'des-cafa-anatomia', 'CAFA, 解剖与透视造型. Aplicação da anatomia ao desenho da figura.'),
    ('des-mapa-figura', 'des-cafa-linha', 'CAFA, 线描. A tradição do baimiao explora a figura por meio da linha.'),
    ('des-mapa-figura', 'des-cafa-studio1', 'CAFA, Xia Libin, Methods and Requirements. O estudo de mãos e pés dá origem à prática com uma mão.'),
    ('des-mapa-investigar', 'des-rca-posicao', 'RCA, Positioning Painting. Identificação do tema da pesquisa e experimentação no ateliê.'),
    ('des-mapa-investigar', 'des-rca-irp', 'RCA, Independent Research Project. Produção de um conjunto de obras para exposição.'),
    ('des-mapa-apresentar', 'des-rca-focus', 'RCA, Painting in Focus. Apresentação oral do trabalho e da pesquisa.'),
    ('des-mapa-apresentar', 'des-rca-irp', 'RCA, Independent Research Project. Preparação das obras para exposição pública. O Forge adapta essa etapa à série de dois desenhos.'),
    ('des-mapa-figura', 'des-arteaga-4', 'A unidade ensina a sombrear uma mão com hachuras. Alvaro Arteaga, Domestika, U4, La mano achurada · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-mapa-observar', 'des-arteaga-3', 'Dibujo de contorno 1 e 2 orientam o estudo da linha. O exercício de cópia vem de Ruskin.'),
    ('des-mapa-valores', 'des-maciel-4', 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una hoja · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-mapa-cor', 'des-maciel-4', 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una flor, P1 e P2 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela')
ON CONFLICT (subject_id, origin_id) DO UPDATE SET
    bibliographic_references = excluded.bibliographic_references;

INSERT INTO skills (catalog_key, name, description, bibliographic_references, image_url) VALUES
    ('des-contorno', 'Conferir proporções e curvas do contorno', 'Comparar o contorno desenhado com o modelo e identificar diferenças de proporção, direção e curvatura.', 'John Ruskin, The Elements of Drawing, carta I, exercício II, §§11–12 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — Ruskin usa a sobreposição de um decalque para conferir a cópia feita a olho.', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP880039.jpg'),
    ('des-tom', 'Distinguir luz, meio-tom e sombra', 'Agrupar as áreas claras, intermediárias e escuras para dar volume ao desenho.', 'Harold Speed, The Practice and Science of Drawing, cap. IX, pp. 110–114 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm — Speed começa o estudo do volume com três grandes grupos de tons.', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP814831.jpg'),
    ('des-cor', 'Comparar a luminosidade das cores', 'Identificar quais cores são mais claras ou mais escuras e conservar essa relação no desenho.', 'John Ruskin, The Elements of Drawing, carta III, §§234–238 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — Ruskin mostra como preservar as relações entre as cores quando o material limita os tons disponíveis.', 'https://images.metmuseum.org/CRDImages/ep/web-large/DP-14936-049.jpg'),
    ('des-foco', 'Criar um ponto de interesse na composição', 'Escolher a forma que deve atrair o olhar primeiro e distribuir as outras de modo a destacá-la.', 'John Ruskin, The Elements of Drawing, carta III, §§193–194 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — Ruskin descreve como uma forma dominante dá unidade ao conjunto.', 'https://images.metmuseum.org/CRDImages/ep/web-large/DP-25460-001.jpg'),
    ('des-estrutura', 'Relacionar a estrutura do corpo à pose', 'Localizar articulações e pontos em que os ossos se destacam para representar a postura e o gesto.', 'Harold Speed, The Practice and Science of Drawing, cap. IX, pp. 122–123 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm — Speed relaciona a estrutura óssea ao gesto da figura, tanto em repouso quanto em movimento.', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP805819.jpg'),
    ('des-medida', 'Comparar proporções com uma medida de referência', 'Usar a largura de um objeto como unidade e contar quantas vezes ela cabe em outra dimensão da imagem.', 'David DeRoche, Drawing is Seeing, 2022, cap. 4, figs. 4.1–4.3. O lápis conserva a medida entre o polegar e a ponta ao passar da largura à altura. · https://openoregon.pressbooks.pub/drawing/part/chapter-4-measuring-your-subject/', 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Leonardo_da_Vinci-_Vitruvian_Man.JPG'),
    ('des-perspectiva', 'Desenhar interiores com um ou dois pontos de fuga', 'Separar as verticais das linhas que convergem para cada ponto de fuga e conferir suas inclinações, mesmo quando os pontos ficam fora do papel.', 'David DeRoche, Drawing is Seeing, 2022, cap. 7, figs. 7.13–7.16. A vista frontal e a vista de canto do mesmo ambiente mostram como muda a convergência das arestas. · https://openoregon.pressbooks.pub/drawing/part/chapter-6-perspective/ · Imagem de Mmroberts, TwoPointPerspective · https://commons.wikimedia.org/wiki/File:TwoPointPerspective.png · CC BY 3.0 · https://creativecommons.org/licenses/by/3.0/', 'https://upload.wikimedia.org/wikipedia/commons/f/f5/TwoPointPerspective.png'),
    ('des-analise', 'Explicar o efeito de uma escolha visual', 'Descrever uma mudança visível na obra e explicar como ela influencia a interpretação de quem observa.', 'Jeffrey LeMieux, Rita Tekippe e Pamela J. Sachant, Introduction to Art: Design, Context, and Meaning, cap. 4, §§4.2–4.3 · https://web.ung.edu/media/university-press/Introduction%20to%20Art-082817.pdf#page=100 — O capítulo distingue a descrição dos elementos visuais da interpretação de seus efeitos.', 'https://images.metmuseum.org/CRDImages/ep/web-large/DP-25445-001.jpg'),
    ('des-hachura', 'Sombrear com hachuras', 'Variar a espessura de traços paralelos para criar tons mais claros ou mais escuros.', 'Harold Speed, The Practice and Science of Drawing, cap. IX, p. 118 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm — O exemplo com pincel mostra como a espessura das linhas altera o tom.', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP814530.jpg')
ON CONFLICT (catalog_key) DO UPDATE SET
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references,
    image_url = excluded.image_url;

INSERT INTO exercises (id, topic_id, name, description, bibliographic_references, image_url) VALUES
    ('des-botanica', 'desenho', 'Contorno de uma folha ou flor', 'Escolha uma ilustração botânica simples. Copie o contorno a olho, no tamanho original, com lápis macio. Ajuste as proporções antes de conferir. Trace o original em papel vegetal, sobreponha o decalque à cópia e corrija as diferenças. Repasse a linha devagar com pena e tinta, mantendo a pressão constante e levantando a ponta o mínimo possível.', 'John Ruskin, The Elements of Drawing, carta I, exercício II, §§11–12 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP222156.jpg'),
    ('des-objetos-cafa', 'desenho', 'Natureza-morta em três tons', 'Escolha alguns objetos e arrume-os à sua frente. Observe o conjunto antes de desenhar os detalhes. Agrupe as áreas claras, intermediárias e escuras e represente-as em branco, cinza e preto. Compare a posição e o tamanho de cada área com o que você vê.', 'CAFA, Ye Nan, 素描教学基础, cap. 3 e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33', 'https://images.metmuseum.org/CRDImages/ph/web-large/DP209008.jpg'),
    ('des-fruta-ut', 'desenho', 'Luz e sombra em uma fruta', 'Pegue uma fruta e explore sua forma com os sentidos. Sinta as curvas com os dedos e observe como a luz muda ao longo da superfície. Desenhe a fruta dando a impressão de volume. Na oficina, usa-se giz pastel oleoso em caderno de desenho A4 ou B4.', 'UTokyo, 09269927, 授業計画, encontro 3 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP829448.jpg'),
    ('des-legume-ut', 'desenho', 'Volume de um legume', 'Escolha um legume e observe onde a superfície passa da luz para a sombra. Desenhe o volume como fez com a fruta, distinguindo as áreas iluminadas, os meios-tons e as sombras. Confira se as mudanças de tom acompanham a forma do legume.', 'UTokyo, 09269927, 授業計画, encontro 12 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026', 'https://images.metmuseum.org/CRDImages/as/web-large/DP139063.jpg'),
    ('des-cores-ut', 'desenho', 'Amostras de cor de uma folha ou fruta', 'Escolha uma folha, uma fruta ou outro elemento da natureza. Procure variações de cor na superfície e tente reproduzir cada uma no papel. Compare as amostras com as áreas correspondentes sob a mesma luz. A relação entre as cores mais claras e as mais escuras se manteve?', 'UTokyo, 09269927, 授業計画, encontro 6 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP880040.jpg'),
    ('des-numeros-ut', 'desenho', 'Composição com algarismos', 'Use os algarismos como formas. Observe as curvas, as retas e os espaços vazios de cada um. Distribua-os pela página para criar uma composição. Veja qual forma atrai seu olhar primeiro.', 'UTokyo, 09269927, 授業計画, encontro 8 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Charles_Demuth_-_The_Figure_5_in_Gold_%281928%29.jpg/960px-Charles_Demuth_-_The_Figure_5_in_Gold_%281928%29.jpg'),
    ('des-texturas-ut', 'desenho', 'Colagem de texturas por frotagem', 'Passe a mão por superfícies com relevos diferentes. Coloque uma folha sobre cada uma e esfregue a lateral da ponta do lápis no papel até a textura aparecer. Recorte as impressões e teste diferentes arranjos antes de colar os pedaços. Qual textura chama mais atenção?', 'UTokyo, 09269927, 授業計画, encontro 9 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026', 'https://images.metmuseum.org/CRDImages/as/web-large/DP-18070-001.jpg'),
    ('des-modelo-cafa', 'desenho', 'Desenho de modelo vivo', 'Observe a pose do modelo e esboce a figura inteira. Marque a inclinação dos ombros e da pelve e a posição das articulações. Compare o esboço com a pose e ajuste o que for preciso antes de acrescentar detalhes.', 'CAFA, Ye Nan, 素描教学基础, caps. 4 e 5, aula 5.5 e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33', 'https://images.metmuseum.org/CRDImages/ep/web-large/DP-43276-001.jpg'),
    ('des-maos-pes-cafa', 'desenho', 'Estudo de mãos e pés', 'Na CAFA, o estudo de mãos e pés ocupa uma folha de 520 × 368 mm. Na versão do Forge, desenhe uma de suas mãos em repouso no caderno. Marque o punho, as articulações e as pontas dos dedos. Compare a inclinação dos dedos com a pose e observe onde um dedo encobre outro.', 'CAFA, Xia Libin, Methods and Requirements, item 2 · https://www.cafa.com.cn/en/education/details/8329089', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP836149.jpg'),
    ('des-serie-rca', 'desenho', 'Dois desenhos sobre a mesma pergunta', 'No mestrado, os artistas preparam um conjunto de obras para exposição pública. Na versão do Forge, escolha uma pergunta que possa explorar desenhando. Faça dois desenhos do mesmo tema. Mude uma escolha, como o enquadramento, e compare o efeito. Decida em que ordem vai mostrá-los e explique por quê.', 'RCA, Painting MA 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf', 'https://images.metmuseum.org/CRDImages/as/web-large/DP130155.jpg'),
    ('des-unidade', 'desenho', 'Medir nove frascos sem régua', 'Use a foto dos nove frascos do exercício 4.4, impressa em papel Carta ou sob uma lâmina transparente. Em 20 minutos, tome a largura do primeiro frasco à esquerda como unidade. Marque e numere as repetições de uma ponta à outra do conjunto. Arredonde a largura total para o múltiplo de meia unidade mais próximo. Com a mesma unidade, marque a altura e a largura do segundo frasco da esquerda. Fotografe o resultado.', 'David DeRoche, Drawing is Seeing, 2022, exercício 4.4 · https://openoregon.pressbooks.pub/drawing/chapter/4-2-create-and-use-a-basic/ · Imagem de botho.cc, Screw Top Jars · https://commons.wikimedia.org/wiki/File:Screw_Top_Jars.JPG · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Screw_Top_Jars.JPG/960px-Screw_Top_Jars.JPG'),
    ('des-vazios', 'desenho', 'Desenhar os espaços entre os objetos da pia', 'Na foto da pia do exercício 4.5, impressa em papel Carta ou sob uma lâmina transparente, procure pelo menos quatro espaços vazios entre os objetos. Contorne cada espaço e preencha-o com uma cor uniforme. Se o vão for aberto, feche-o ligando as duas extremidades. Trabalhe por 20 minutos e fotografe o resultado.', 'David DeRoche, Drawing is Seeing, 2022, exercício 4.5 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-4-5-find-the-negative-space/ · Imagem de W.carter, Messy kitchen sink · https://commons.wikimedia.org/wiki/File:Messy_kitchen_sink.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Messy_kitchen_sink.jpg/960px-Messy_kitchen_sink.jpg'),
    ('des-um-ponto', 'desenho', 'Um ponto de fuga no corredor', 'Reserve um quarto da folha de um bloco grande e 30 minutos para desenhar a lápis o corredor da foto do exercício 7.1. Dimensione primeiro a abertura ao fundo. Marque no desenho o ponto de fuga (PF) e a linha do horizonte (LH). Trace as paredes, o piso e o teto. Uma das venezianas está aberta em ângulo e tem dois pontos de fuga próprios. Confira as inclinações com o lápis. Desenhe as venezianas como retângulos antes de acrescentar os arcos.', 'David DeRoche, Drawing is Seeing, 2022, exercício 7.1 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-7-1-2/ · Imagem de Photoexpo, Corredor lateral · https://commons.wikimedia.org/wiki/File:Corredor_lateral.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/', 'https://openoregon.pressbooks.pub/app/uploads/sites/244/2022/02/Corredor_lateral-1024x683.jpg'),
    ('des-dois-pontos', 'desenho', 'Dois pontos de fuga fora do papel', 'Em 30 minutos, desenhe a lápis a sala da foto do exercício 7.2. Ocupe um quarto de uma folha grande, na horizontal. Comece pelo trecho visível do canto atrás da ilha da cozinha. Trace a parede das janelas e a dos armários. Como os dois pontos de fuga ficam fora da imagem, confira as inclinações com o lápis ou o visor. Ignore as vigas escuras. A mesa, as cadeiras, as banquetas, as almofadas, os enfeites e a vista externa são opcionais.', 'David DeRoche, Drawing is Seeing, 2022, exercício 7.2 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-7-2-two-point-perspective/ · Imagem de ChrisCaparro, Brier Living Room · https://commons.wikimedia.org/wiki/File:Brier_Living_Room.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Brier_Living_Room.jpg/960px-Brier_Living_Room.jpg'),
    ('des-fala-rca', 'desenho', 'Apresentação oral da série', 'Apresente seu trabalho e explique o que quis investigar. Na versão do Forge, mostre os dois desenhos lado a lado. Aponte o que mudou de uma versão para a outra e explique o efeito dessa mudança. Se houver público, ouça primeiro o que as pessoas perceberam.', 'RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/David_Teniers_%28II%29_-_The_Gallery_of_Archduke_Leopold_in_Brussels.jpg/960px-David_Teniers_%28II%29_-_The_Gallery_of_Archduke_Leopold_in_Brussels.jpg'),
    ('des-mao-hachura', 'desenho', 'Luz e sombra na mão com hachuras', 'Desenhe uma mão com tinta. Use hachuras paralelas ou cruzadas para representar as sombras. O Forge sugere variar a espessura dos traços e afastar a folha para comparar a região mais escura do desenho com a da mão.', 'Alvaro Arteaga, Domestika, U4, La mano achurada · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Duerer-Prayer.jpg/960px-Duerer-Prayer.jpg'),
    ('des-folha-maciel', 'desenho', 'Uma folha em tons de cinza', 'Observe uma folha de planta. Pinte-a no caderno em grisalha, usando tons de cinza para mostrar as curvas da superfície. O Forge sugere comparar os dois lados da nervura central. Onde a diferença entre claro e escuro é maior?', 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una hoja · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP-46982-001.jpg'),
    ('des-flor-maciel', 'desenho', 'Estudo de uma flor em aquarela', 'Esboce a lápis a forma de uma flor. Use aquarela para dar volume às pétalas, como em uma prancha botânica. O Forge sugere comparar dois tons de uma mesma pétala antes de pintar e conferir se a área mais clara ficou na posição observada.', 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una flor, P1 e P2 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP880040.jpg')
ON CONFLICT (id) DO UPDATE SET
    topic_id = excluded.topic_id,
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references,
    image_url = excluded.image_url;

INSERT INTO subject_exercises (subject_id, exercise_id, required, bibliographic_references) VALUES
    ('des-mapa-observar', 'des-botanica', 1, 'John Ruskin, The Elements of Drawing, carta I, exercício II, §§11–12 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm'),
    ('des-mapa-valores', 'des-objetos-cafa', 1, 'Conferência dos tons sugerida pelo Forge · CAFA, Ye Nan, 素描教学基础, cap. 3 e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-cafa-atelier', 'des-objetos-cafa', NULL, 'CAFA, Ye Nan, 素描教学基础, cap. 3 e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-mapa-valores', 'des-fruta-ut', 1, 'Estudo de luz e sombra sugerido pelo Forge · UTokyo, 09269927, 授業計画, encontro 3 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-fruta-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 3 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-valores', 'des-legume-ut', 0, 'Divisão em três tons sugerida pelo Forge · UTokyo, 09269927, 授業計画, encontro 12 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-legume-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 12 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-cor', 'des-cores-ut', 1, 'Comparação de amostras sugerida pelo Forge · UTokyo, 09269927, 授業計画, encontro 6 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-cores-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 6 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-compor', 'des-numeros-ut', 0, 'Verificação do ponto de interesse sugerida pelo Forge · UTokyo, 09269927, 授業計画, encontro 8 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-numeros-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 8 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-compor', 'des-texturas-ut', 1, 'Comparação dos arranjos sugerida pelo Forge · UTokyo, 09269927, 授業計画, encontro 9 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-ut-oficina', 'des-texturas-ut', NULL, 'UTokyo, 09269927, 授業計画, encontro 9 · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-mapa-figura', 'des-modelo-cafa', 0, 'Conferência da pose sugerida pelo Forge · CAFA, Ye Nan, 素描教学基础, caps. 4 e 5, aula 5.5 e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-cafa-atelier', 'des-modelo-cafa', NULL, 'CAFA, Ye Nan, 素描教学基础, caps. 4 e 5, aula 5.5 e relato docente · https://www.cafa.edu.cn/st/2020/90120374.htm · https://events.cafa.edu.cn/2018jwc/c/?N=295&NIT=33'),
    ('des-mapa-figura', 'des-maos-pes-cafa', 1, 'Recorte do Forge · CAFA, Xia Libin, Methods and Requirements, item 2 · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-cafa-studio1', 'des-maos-pes-cafa', NULL, 'CAFA, Xia Libin, Methods and Requirements, item 2 · https://www.cafa.com.cn/en/education/details/8329089'),
    ('des-mapa-investigar', 'des-serie-rca', 1, 'Redução de escala do Forge · RCA, Painting MA 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-rca-irp', 'des-serie-rca', NULL, 'RCA, Painting MA 2026/27, §4, Independent Research Project · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-mapa-apresentar', 'des-fala-rca', 1, 'Adaptação do Forge à série pessoal · RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-mapa-observar', 'des-unidade', 0, 'David DeRoche, Drawing is Seeing, 2022, exercício 4.4 · https://openoregon.pressbooks.pub/drawing/chapter/4-2-create-and-use-a-basic/ · Imagem de botho.cc, Screw Top Jars · https://commons.wikimedia.org/wiki/File:Screw_Top_Jars.JPG · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-deroche-4', 'des-unidade', NULL, 'David DeRoche, Drawing is Seeing, 2022, exercício 4.4 · https://openoregon.pressbooks.pub/drawing/chapter/4-2-create-and-use-a-basic/ · Imagem de botho.cc, Screw Top Jars · https://commons.wikimedia.org/wiki/File:Screw_Top_Jars.JPG · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-mapa-observar', 'des-vazios', 0, 'David DeRoche, Drawing is Seeing, 2022, exercício 4.5 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-4-5-find-the-negative-space/ · Imagem de W.carter, Messy kitchen sink · https://commons.wikimedia.org/wiki/File:Messy_kitchen_sink.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-deroche-4', 'des-vazios', NULL, 'David DeRoche, Drawing is Seeing, 2022, exercício 4.5 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-4-5-find-the-negative-space/ · Imagem de W.carter, Messy kitchen sink · https://commons.wikimedia.org/wiki/File:Messy_kitchen_sink.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-mapa-compor', 'des-um-ponto', 0, 'David DeRoche, Drawing is Seeing, 2022, exercício 7.1 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-7-1-2/ · Imagem de Photoexpo, Corredor lateral · https://commons.wikimedia.org/wiki/File:Corredor_lateral.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-deroche-7', 'des-um-ponto', NULL, 'David DeRoche, Drawing is Seeing, 2022, exercício 7.1 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-7-1-2/ · Imagem de Photoexpo, Corredor lateral · https://commons.wikimedia.org/wiki/File:Corredor_lateral.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-mapa-compor', 'des-dois-pontos', 0, 'David DeRoche, Drawing is Seeing, 2022, exercício 7.2 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-7-2-two-point-perspective/ · Imagem de ChrisCaparro, Brier Living Room · https://commons.wikimedia.org/wiki/File:Brier_Living_Room.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-deroche-7', 'des-dois-pontos', NULL, 'David DeRoche, Drawing is Seeing, 2022, exercício 7.2 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-7-2-two-point-perspective/ · Imagem de ChrisCaparro, Brier Living Room · https://commons.wikimedia.org/wiki/File:Brier_Living_Room.jpg · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/'),
    ('des-rca-focus', 'des-fala-rca', NULL, 'RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-mapa-figura', 'des-mao-hachura', 0, 'Alvaro Arteaga, Domestika, U4, La mano achurada · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-arteaga-4', 'des-mao-hachura', NULL, 'Alvaro Arteaga, Domestika, U4, La mano achurada · https://www.domestika.org/es/courses/3123-tecnicas-de-dibujo-para-principiantes-trabaja-la-observacion'),
    ('des-mapa-valores', 'des-folha-maciel', 0, 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una hoja · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-maciel-4', 'des-folha-maciel', NULL, 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una hoja · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-mapa-cor', 'des-flor-maciel', 0, 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una flor, P1 e P2 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela'),
    ('des-maciel-4', 'des-flor-maciel', NULL, 'Paulina Maciel, Cuaderno botánico en acuarela, U4, Ilustración de una flor, P1 e P2 · https://www.domestika.org/es/courses/732-cuaderno-botanico-en-acuarela')
ON CONFLICT (subject_id, exercise_id) DO UPDATE SET
    required = excluded.required,
    bibliographic_references = excluded.bibliographic_references;

-- A seta indica onde reaplicar uma habilidade durante a prática.
WITH links (parent_key, child_key, reference) AS (VALUES
    ('des-medida', 'des-contorno', 'Forge, revisão da sessão 1. Confira se a largura escolhida como unidade cabe no contorno desenhado tantas vezes quanto no original. DeRoche, cap. 4, figs. 4.1–4.3.'),
    ('des-medida', 'des-perspectiva', 'Forge, extensão da sessão 4. Compare a largura da abertura ao fundo com a do corredor antes de traçar as linhas de fuga. DeRoche, exercício 7.1.'),
    ('des-perspectiva', 'des-analise', 'Forge, sessões 6–8. Se a série mostrar interiores, explique como a altura do horizonte alterou a porção visível do piso. DeRoche, cap. 7, fig. 7.12.'),
    ('des-contorno', 'des-estrutura', 'Plano de estudos do Forge, sessões 1 e 5. Retome a conferência de inclinações e proporções do contorno ao desenhar a estrutura da mão.'),
    ('des-tom', 'des-cor', 'Plano de estudos do Forge, sessões 2 e 3. Retome a comparação de claro e escuro para distinguir a luminosidade das amostras de cor.'),
    ('des-tom', 'des-foco', 'Plano de estudos do Forge, sessões 2 e 4. Use o contraste entre massas claras e escuras para testar qual área da composição chama atenção primeiro.'),
    ('des-cor', 'des-analise', 'Plano de estudos do Forge, sessões 3 e 6–8. Se a investigação retomar um estudo de cor, descreva como a relação entre as cores mudou e explique seu efeito na série.'),
    ('des-foco', 'des-analise', 'Plano de estudos do Forge, sessões 4 e 6–8. Retome uma escolha de composição na série e explique onde ela leva o olhar em cada versão.'),
    ('des-estrutura', 'des-analise', 'Plano de estudos do Forge, sessões 5 e 6–8. Se a investigação usar o desenho da mão, explique que partes da estrutura preservam o gesto quando o recorte muda.'),
    ('des-tom', 'des-hachura', 'Plano do Forge, sessões 2 e 5. Identifique as áreas de luz e sombra antes de escolher a espessura dos traços na mão.')
)
INSERT INTO skill_relations (parent_skill_id, child_skill_id, bibliographic_references)
SELECT parent.id, child.id, links.reference FROM links
JOIN skills parent ON parent.catalog_key = links.parent_key
JOIN skills child ON child.catalog_key = links.child_key
WHERE true
ON CONFLICT (parent_skill_id, child_skill_id) DO UPDATE SET
    bibliographic_references = excluded.bibliographic_references;

WITH links (item, skill) AS (VALUES
    ('des-unidade', 'des-medida'),
    ('des-vazios', 'des-contorno'),
    ('des-um-ponto', 'des-perspectiva'),
    ('des-dois-pontos', 'des-perspectiva'),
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
    ('des-texturas-ut', 'des-foco'),
    ('des-mao-hachura', 'des-hachura'),
    ('des-folha-maciel', 'des-tom'),
    ('des-flor-maciel', 'des-cor')
)
INSERT INTO skill_exercises (exercise_id, skill_id)
SELECT links.item, skills.id FROM links JOIN skills ON skills.catalog_key = links.skill
WHERE true
ON CONFLICT (exercise_id, skill_id) DO NOTHING;

WITH links (item, skill) AS (VALUES
    ('des-deroche-4', 'des-medida'),
    ('des-deroche-4', 'des-contorno'),
    ('des-deroche-7', 'des-perspectiva'),
    ('des-mapa-observar', 'des-medida'),
    ('des-mapa-compor', 'des-perspectiva'),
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
    ('des-ut-oficina', 'des-tom'),
    ('des-arteaga-4', 'des-hachura'),
    ('des-mapa-figura', 'des-hachura'),
    ('des-maciel-4', 'des-tom'),
    ('des-maciel-4', 'des-cor')
)
INSERT INTO subject_skills (subject_id, skill_id)
SELECT links.item, skills.id FROM links JOIN skills ON skills.catalog_key = links.skill
WHERE true
ON CONFLICT (subject_id, skill_id) DO NOTHING;

INSERT INTO prerequisites (subject_id, requires_id, author, reason, bibliographic_references) VALUES
    ('des-mapa-apresentar', 'des-mapa-investigar', 'Forge', 'Para explicar o efeito de uma escolha visual na apresentação oral, você precisa ter os dois desenhos da série e identificar o que mudou entre eles.', 'Jeffrey LeMieux, Rita Tekippe e Pamela J. Sachant, Introduction to Art: Design, Context, and Meaning, cap. 4, §§4.2–4.3 · https://web.ung.edu/media/university-press/Introduction%20to%20Art-082817.pdf#page=100 · RCA, Painting MA 2026/27, §4, Painting in Focus · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf')
ON CONFLICT (subject_id, requires_id) DO UPDATE SET
    author = excluded.author,
    reason = excluded.reason,
    bibliographic_references = excluded.bibliographic_references;
