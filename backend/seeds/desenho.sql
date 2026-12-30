-- A transação e a verificação de reaplicação pertencem ao importador.

-- O catálogo anterior pode ter conclusões e sessões vinculadas.
UPDATE curricula SET archived=1
 WHERE topic_id='desenho' AND id IN ('des-forge','des-usp','des-ou','des-uk','des-arteaga','des-maciel');

-- As práticas substituídas permanecem disponíveis para o histórico.
UPDATE exercises SET archived=1
 WHERE id IN ('des-mao-hachura','des-folha-maciel','des-flor-maciel');

INSERT INTO topics (id, name, description, bibliographic_references, image_url) VALUES
    ('desenho', 'Desenho', 'Do contorno observado à apresentação de uma série própria. Os fundamentos da CAFA, as oficinas da Faculdade de Educação da Universidade de Tóquio e a investigação de ateliê do RCA orientam o percurso. Amplie os estudos com David DeRoche, experimentos de cor do MIT e um percurso de design de personagens.', 'https://www.cafa.edu.cn/st/2018/10319459.htm · https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026 · https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf · https://openoregon.pressbooks.pub/drawing/', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP-37113-001.jpg')
ON CONFLICT (id) DO UPDATE SET
    name = excluded.name,
    description = excluded.description,
    bibliographic_references = excluded.bibliographic_references,
    image_url = excluded.image_url;

INSERT INTO curricula (id, topic_id, name, kind, institution, country, version, bibliographic_references) VALUES
    ('des-mapa', 'desenho', 'Percurso de desenho', 'forge', 'Forge', NULL, '2026', 'O percurso do Forge reúne programas universitários, um manual aberto e práticas de design de personagens.'),
    ('des-cafa', 'desenho', 'Fundamentos da forma · 造型学院基础部', 'source', 'Central Academy of Fine Arts', 'China', 'Perfil de 2018 e curso de Ye Nan publicado em 2020', 'https://www.cafa.edu.cn/st/2018/10319459.htm · https://www.cafa.edu.cn/st/2020/90120374.htm'),
    ('des-utokyo', 'desenho', 'Pintura e expressão plástica · 09269927', 'source', 'The University of Tokyo', 'Japão', '2026 · A1/A2', 'https://catalog.he.u-tokyo.ac.jp/detail?code=09269927&year=2026'),
    ('des-deroche', 'desenho', 'Drawing is Seeing · manual de iniciação', 'source', 'Open Oregon Educational Resources', 'Estados Unidos', '2022', 'David DeRoche, Drawing is Seeing, 2022 · https://openoregon.pressbooks.pub/drawing/'),
    ('des-rca', 'desenho', 'Painting MA', 'source', 'Royal College of Art', 'Reino Unido', '2026/27', 'https://www.rca.ac.uk/documents2/1491/2026-27-rca-ma-painting-programme-specification.pdf'),
    ('des-mit-cor', 'desenho', 'Art of Color · ES.298', 'source', 'Massachusetts Institute of Technology', 'Estados Unidos', 'Primavera de 2005 · graduação', 'https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/'),
    ('des-denver-personagem', 'desenho', 'Comic Book Character Design Camp', 'source', 'University of Colorado Denver', 'Estados Unidos', 'LYNX Camp · 2021', 'https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-cornell-personagem', 'desenho', 'Creating Art Assets · Character Design', 'source', 'Cornell University', 'Estados Unidos', 'CS3152 · primavera de 2021 · recorte do laboratório', 'https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/')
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
    ('des-mapa-investigar', 'des-mapa', 'Investigação de ateliê', 7, 'Projeto', 'Escolha uma pergunta que possa explorar em dois desenhos. Como o enquadramento muda o gesto de uma mão, por exemplo? Guarde as duas versões para mostrar o que descobriu.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mapa-apresentar', 'des-mapa', 'Apresentação e crítica', 8, 'Projeto', 'Mostre sua série e explique o efeito de uma mudança entre as versões. Compare a sua leitura com a de outra pessoa. Se estiver sozinho, grave a apresentação e volte a ouvi-la no dia seguinte.', 'Curadoria e plano do Forge. Ver disciplinas de origem e atividades.'),
    ('des-mit-cor-1', 'des-mit-cor', 'Interaction of Color', 1, 'Sessão 1', 'Ordenar amostras de cor da mais clara à mais escura.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-2', 'des-mit-cor', 'Historical Use of Color in the Arts', 2, 'Sessão 2', 'Comparar a aparência de quadrados coloridos sobre fundos diferentes e montar um círculo cromático.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-3', 'des-mit-cor', 'Visual Design and Unified Space', 3, 'Sessão 3', 'Compor com letras sobrepostas e criar uma impressão de transparência por meio da cor.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-4', 'des-mit-cor', 'Color Balance', 4, 'Sessão 4', 'Variar larguras e tons de faixas cinzentas e coloridas para equilibrar o conjunto.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-5', 'des-mit-cor', 'Color as Expression', 5, 'Sessão 5', 'Justapor cores para expressar conceitos físicos e estados emocionais.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-6', 'des-mit-cor', 'Color as Impression', 6, 'Sessão 6', 'Compor uma impressão de uma estação do ano com amostras de cor.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-7', 'des-mit-cor', 'Searching for Tension: Color Squares', 7, 'Sessão 7', 'Compor dois quadrados, um com valores de cinza e outro com valores de cor.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-8', 'des-mit-cor', 'Warm-Cold Colors', 8, 'Sessão 8', 'Organizar amostras para produzir uma passagem entre cores quentes e frias.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-9', 'des-mit-cor', 'Learning To Use Watercolors', 9, 'Sessão 9', 'Sessão de introdução à aquarela.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-10', 'des-mit-cor', 'Composition and Painting', 10, 'Sessão 10', 'Sessão sobre composição e pintura.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-11', 'des-mit-cor', 'Painting Studio', 11, 'Sessão 11–14', 'Sessões de prática de pintura em ateliê.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-12', 'des-mit-cor', 'Final Review', 12, 'Sessão 15', 'Sessão final de revisão dos trabalhos.', 'MIT OCW, ES.298, Calendar e Projects · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/syllabus/ · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-denver-dia-1', 'des-denver-personagem', 'Day 1', 1, 'Dia 1', 'Experimentar silhuetas pequenas e testar alternativas de forma.', 'LYNX Camp, Day 1 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-denver-dia-2', 'des-denver-personagem', 'Day 2', 2, 'Dia 2', 'Escolher cinco silhuetas, refiná-las e reunir referências.', 'LYNX Camp, Day 2 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-denver-dia-3', 'des-denver-personagem', 'Day 3', 3, 'Dia 3', 'Escolher um estudo refinado e preparar seu desenho linear.', 'LYNX Camp, Day 3 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-denver-dia-4', 'des-denver-personagem', 'Day 4', 4, 'Dia 4', 'Definir cores dominantes e de acento, distinguir materiais e acrescentar sombra e luz.', 'LYNX Camp, Day 4 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-denver-dia-5', 'des-denver-personagem', 'Day 5', 5, 'Dia 5', 'Apresentar o desenho final para discussão e crítica.', 'LYNX Camp, Day 5 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-cornell-char-1', 'des-cornell-personagem', 'Write a Personality and History', 1, 'Character Design', 'Escrever uma ficha que ligue o mundo, o passado, a personalidade ou os objetivos à aparência.', 'Cornell CS3152, Write a Personality and History · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#write-a-personality-and-history'),
    ('des-cornell-char-2', 'des-cornell-personagem', 'Sketch Your Character', 2, 'Character Design', 'Testar ideias em esboços e rever a ficha conforme surgirem novas possibilidades.', 'Cornell CS3152, Sketch Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#sketch-your-character'),
    ('des-cornell-char-3', 'des-cornell-personagem', 'Draw Your Character', 3, 'Character Design', 'Resolver uma pose característica e preparar o desenho para receber cor.', 'Cornell CS3152, Draw Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#draw-your-character'),
    ('des-cornell-char-4', 'des-cornell-personagem', 'Set Your Drawing as the Outline', 4, 'Character Design', 'Separar traço e cor em camadas.', 'Cornell CS3152, Set Your Drawing as the Outline · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#set-your-drawing-as-the-outline'),
    ('des-cornell-char-5', 'des-cornell-personagem', 'Color and Shade Your Image', 5, 'Character Design', 'Escolher uma paleta e desenvolver a iluminação da pose.', 'Cornell CS3152, Color and Shade Your Image · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#color-and-shade-your-image'),
    ('des-cornell-char-6', 'des-cornell-personagem', 'Understanding the Alpha Channel', 6, 'Character Design', 'Preparar um fundo transparente para integrar a figura ao jogo.', 'Cornell CS3152, Understanding the Alpha Channel · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#understanding-the-alpha-channel'),
    ('des-cornell-char-7', 'des-cornell-personagem', 'Save Your Results', 7, 'Character Design', 'Exportar a pose em um formato que preserve transparência.', 'Cornell CS3152, Save Your Results · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#save-your-results'),
    ('des-cornell-char-8', 'des-cornell-personagem', 'Character Turnaround', 8, 'Character Design', 'Mostrar o personagem em cinco ou seis ângulos coloridos e em quatro a seis esboços de ação.', 'Cornell CS3152, Character Turnaround · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#character-turnaround'),
    ('des-mapa-personagens', 'des-mapa', 'Design de personagens', 6, 'Explorações', 'Crie um personagem próprio. Ligue duas escolhas visuais à sua história, compare silhuetas, desenhe uma pose característica, escolha as cores e monte uma prancha que preserve sua identidade em diferentes vistas.', 'Curadoria do Forge. Consulte os exercícios e as origens.')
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
    ('des-mapa-valores', 'des-deroche-6', 'DeRoche, cap. 6. A esfera separa o estudo da iluminação da complexidade do contorno.'),
    ('des-mapa-figura', 'des-deroche-6', 'DeRoche, exercício 6.3. A cópia mostra como a direção das hachuras indica volume e textura na figura.'),
    ('des-mapa-observar', 'des-deroche-5', 'DeRoche, cap. 5. Transporte de medidas e conferência de alinhamentos em desenhos de contorno.'),
    ('des-mapa-figura', 'des-deroche-9', 'DeRoche, cap. 9. Localização dos traços e modelagem do rosto em duas etapas.'),
    ('des-mapa-cor', 'des-mit-cor-2', 'MIT ES.298, sessão 2. Comparar um mesmo tom sob três condições de contraste.'),
    ('des-mapa-compor', 'des-mit-cor-3', 'MIT ES.298, sessão 3. Organizar formas sobrepostas e usar a cor para tornar legíveis as interseções.'),
    ('des-mapa-personagens', 'des-denver-dia-1', 'Denver, dias 1–3. Começar por silhuetas, selecionar cinco e desenvolver uma.'),
    ('des-mapa-personagens', 'des-denver-dia-4', 'Denver, dia 4. Aplicar cores dominantes e de acento e distinguir materiais.'),
    ('des-mapa-personagens', 'des-cornell-char-1', 'Cornell CS3152. Traduzir personalidade e história em escolhas de desenho.'),
    ('des-mapa-personagens', 'des-cornell-char-2', 'Cornell CS3152. Explorar a descrição em esboços e rever a ficha.'),
    ('des-mapa-personagens', 'des-cornell-char-3', 'Cornell CS3152. Comunicar a personalidade por meio da pose.'),
    ('des-mapa-personagens', 'des-cornell-char-8', 'Cornell CS3152. Documentar a aparência de vários ângulos e explorar ações.')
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
    ('des-hachura', 'Sombrear com hachuras', 'Variar a espessura de traços paralelos para criar tons mais claros ou mais escuros.', 'Harold Speed, The Practice and Science of Drawing, cap. IX, p. 118 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm — O exemplo com pincel mostra como a espessura das linhas altera o tom.', 'https://images.metmuseum.org/CRDImages/dp/web-large/DP814530.jpg'),
    ('des-personagem-tracos', 'Traduzir traços do personagem em escolhas visuais', 'Relacionar história, atividade ou ambiente a escolhas observáveis de roupa, postura ou acessórios.', 'George Maestri, Digital Character Animation 3, cap. 1, Basics of Character Design · https://www.oreilly.com/library/view/digital-character-animation/0321376005/ch01.html — O autor relaciona personalidade a escolhas de forma, cor, textura e roupa.', 'https://upload.wikimedia.org/wikipedia/commons/d/da/Alice_par_John_Tenniel_02.png'),
    ('des-personagem-silhueta', 'Diferenciar personagens pela silhueta', 'Variar proporções e espaços entre as formas para preservar a leitura da figura em miniatura.', 'Harold Speed, The Practice and Science of Drawing, cap. V, pp. 65–67 · https://www.gutenberg.org/files/14264/14264-h/14264-h.htm#Page_66 — A comparação entre Michelangelo e Degas mostra como destacar as massas muda a leitura do contorno.', 'https://upload.wikimedia.org/wikipedia/commons/9/97/Arthur_Rackham_Cinderella_silhouette_illustration.jpg'),
    ('des-personagem-gesto', 'Comunicar ação e atitude pela pose', 'Organizar direção, apoio e distribuição de peso de forma que a ação seja reconhecível.', 'Preston Blair, Advanced Animation, 1ª ed., pp. 6–9, The Line of Action e Constructing an Animated Character · https://uploads.animationresources.org/pics06/refpack021-advancedanimation.pdf#page=5 — A linha de ação indica a direção da pose antes da construção dos volumes e dos membros.', 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Winsor_McCay_and_Gertie_the_Dinosaur_%28original_art%29.jpg'),
    ('des-personagem-cor', 'Definir cor dominante e acentos do personagem', 'Organizar as áreas de cor e contraste para dar destaque a traços e diferenciar superfícies.', 'John Ruskin, The Elements of Drawing, carta III, §§193–194 e 221–223 · https://www.gutenberg.org/files/30325/30325-h/30325-h.htm — As passagens tratam da forma dominante e dos contrastes localizados. A aplicação ao figurino está no roteiro de Denver.', 'https://upload.wikimedia.org/wikipedia/commons/3/31/L%C3%A9on_Bakst_001.jpg'),
    ('des-personagem-coerencia', 'Manter a identidade do personagem entre vistas', 'Usar guias e medidas para conservar proporções e a posição dos traços característicos ao girar a figura.', 'Preston Blair, Advanced Animation, 1ª ed., pp. 8–9 e 13 · https://uploads.animationresources.org/pics06/refpack021-advancedanimation.pdf#page=6 — As guias entre vistas ajudam a manter as proporções e a orientar as formas.', 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Fig._Character_Design_Model_Sheet_B_%28cc%29_2017_02.jpg')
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
    ('des-esferas-deroche', 'desenho', 'Cinco formas de sombrear uma esfera', 'Desenhe cinco esferas de pelo menos 5 cm de diâmetro em 20 minutos. Use a figura 6.22 como modelo. Comece com círculos leves a lápis 4H, exceto na esfera feita de pontos. Use HB para hachuras simples, hachuras cruzadas e rabiscos. Para o esfuminho, acumule grafite de leve antes de espalhá-lo. Na última esfera, construa o volume com pontos de grafite maciço. Inclua a sombra projetada em todas. O Forge sugere conferir se a posição da luz parece a mesma nas cinco esferas.', 'David DeRoche, Drawing is Seeing, exercício 6.1 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-1-2/', 'https://openoregon.pressbooks.pub/app/uploads/sites/244/2022/01/shading-types--768x593.jpg'),
    ('des-hachuras-deroche', 'desenho', 'Hachuras em um desenho de Van Gogh', 'Copie a figura 6.24 em cerca de 14 × 22 cm. Reserve 45 minutos. Meça os elementos principais e esboce-os de leve com lápis 4H. Confira as proporções e os ângulos. Com o lápis 4B, reproduza as sombras e os demais traços. Observe como a direção e a curvatura das hachuras indicam volumes e texturas. O Forge sugere comparar a área mais escura da cópia com a da figura original.', 'David DeRoche, Drawing is Seeing, exercício 6.3 · https://openoregon.pressbooks.pub/drawing/chapter/exersise-5-2-shading-of-figure/', 'https://openoregon.pressbooks.pub/app/uploads/sites/244/2022/01/vincent_gogh_man_sitting_reading.jpg'),
    ('des-garrafa', 'desenho', 'Contorno e proporção de um frasco de perfume', 'Reserve 30 minutos e um quarto da folha. Use a fotografia da figura 5.13. Com lápis 4H, marque o eixo e a base do frasco. Use sua largura como unidade para conferir a altura, que mede pouco menos de três larguras. Marque a altura da tampa e os extremos das elipses antes de desenhar as curvas. Mantenha as marcas leves de construção e reforce com HB os trechos conferidos. O exercício é de linha, sem sombreamento.', 'David DeRoche, Drawing is Seeing, exercício 5.1, figs. 5.13–5.34 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-1-3/', 'https://openoregon.pressbooks.pub/app/uploads/sites/244/2022/03/Perfume_Bottle.jpg'),
    ('des-sapatos', 'desenho', 'Proporções e espaços vazios de dois sapatos', 'Reserve 40 minutos e um quarto da folha. Use os sapatos infantis da figura 5.52. Envolva o par numa forma simples, com segmentos retos e leves em 4H. Confira os alinhamentos e o formato das aberturas com um visor transparente. Em seguida, refine as curvas, mantenha as marcas de construção e reforce os contornos com HB. Os cadarços são opcionais. O exercício é de linha, sem sombreamento.', 'David DeRoche, Drawing is Seeing, exercício 5.4, figs. 5.52–5.54 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-4-shoes/', 'https://openoregon.pressbooks.pub/app/uploads/sites/244/2022/03/Vita_barnskor_fr_1960-t_-_8476-1024x768.jpg'),
    ('des-autorretrato', 'desenho', 'Autorretrato em linha, luz e sombra', 'Reserve 20 minutos para desenhar o esquema frontal do capítulo 9 em tamanho natural com 4H e HB. Centralize a cabeça e marque pescoço, ombros, olhos, nariz, lábios e orelhas. Mantenha as linhas de referência e fotografe essa etapa para guardar a construção. Para o acabamento, o manual prevê mais 120 minutos. Confira a iluminação do rosto, apague as guias desnecessárias e modele as transições com grafite e esfuminho. O Forge sugere comparar o esboço e o estudo final e localizar uma relação de luz e sombra que ajude a perceber o volume.', 'David DeRoche, Drawing is Seeing, exercícios 9.3 e 9.4 · https://openoregon.pressbooks.pub/drawing/chapter/1205/ · https://openoregon.pressbooks.pub/drawing/chapter/exercise-9-4-self-portrait/', 'https://collectionapi.metmuseum.org/api/collection/v1/iiif/919848/2306073/main-image'),
    ('des-cor-fundos', 'desenho', 'A mesma cor sobre três fundos', 'Recorte três quadrados idênticos de papel colorido, com cerca de 2,5 cm de lado. Recorte três fundos de cerca de 7,6 cm de lado. Escolha um fundo com valor semelhante ao quadrado, um mais claro e um mais escuro. Centralize as amostras e monte os três conjuntos lado a lado em cartolina branca de cerca de 33 × 36 cm. Compare onde o mesmo quadrado parece mais claro. O Forge sugere aproximar as amostras fora dos fundos para confirmar que são iguais.', 'MIT OpenCourseWare, Art of Color, sessão 2, Color Values · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/', 'https://upload.wikimedia.org/wikipedia/commons/5/56/Contrast-simultani.png'),
    ('des-letras-cor', 'desenho', 'Letras sobrepostas com efeito de transparência', 'Em cartolina quadrada de cerca de 30 cm de lado, disponha três letras grandes de cores primárias, com partes sobrepostas. Nas interseções, substitua a cor pela secundária correspondente à mistura escolhida. Ajuste seu valor até a sobreposição parecer transparente e as letras continuarem legíveis. Compare a distribuição das letras e dos espaços vazios antes de fixar o arranjo.', 'MIT OpenCourseWare, Art of Color, sessão 3, Letters: Color Transparency and Unified Space · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/', 'https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/9ca2cb314b1d08fa98347467ec8d84e0_unified_space.jpg'),
    ('des-personagem-brief', 'desenho', 'Ficha visual do personagem', 'Invente um personagem e escreva uma breve ficha. Escolha perguntas do roteiro sobre seu cotidiano, mundo, objetivos, passado ou capacidades. Faça esboços de aparência a partir da descrição e revise a ficha se surgir uma ideia melhor. O Forge sugere apontar duas escolhas visíveis de roupa, acessório ou postura e relacioná-las ao que escreveu.', 'Cornell CS3152, Write a Personality and History e Sketch Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#write-a-personality-and-history', 'https://upload.wikimedia.org/wikipedia/commons/d/da/Alice_par_John_Tenniel_02.png'),
    ('des-personagem-silhuetas', 'desenho', 'Vinte a trinta silhuetas de um personagem', 'Desenhe de 20 a 30 silhuetas em miniatura do seu personagem e varie proporções, postura ou roupas. Escolha cinco para refinar e faça o desenho linear de uma delas. O Forge sugere olhar as cinco como manchas escuras, localizar onde braços e pernas se confundem com o corpo e corrigir uma sobreposição antes de acrescentar detalhes.', 'University of Colorado Denver, Comic Book Character Design Camp, dias 1–3, p. 1 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf', 'https://upload.wikimedia.org/wikipedia/commons/9/97/Arthur_Rackham_Cinderella_silhouette_illustration.jpg'),
    ('des-personagem-pose', 'desenho', 'Pose característica do personagem', 'Desenhe o personagem numa pose que mostre sua atitude ou uma ação típica. Você pode partir de um dos esboços e deixar o fundo em branco. O Forge aceita desenho em papel. Confira a direção da pose e, se o personagem estiver no chão, seus apoios. Depois, experimente mostrar a pose sem a ficha a outra pessoa e comparar o que ela leu com sua intenção. Se estiver estudando sozinho, reveja o desenho no dia seguinte.', 'Cornell CS3152, Draw Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#draw-your-character', 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Winsor_McCay_and_Gertie_the_Dinosaur_%28original_art%29.jpg'),
    ('des-personagem-paleta', 'desenho', 'Cores e materiais do personagem', 'Reúna referências e aplique cores chapadas ao desenho linear. Escolha a cor que domina o conjunto e as cores de acento. Ajuste as áreas de cor aos materiais do traje e dos acessórios. Acrescente sombras, luzes e os detalhes finais. O Forge sugere observar o desenho reduzido e conferir se o acento ainda destaca o detalhe escolhido.', 'University of Colorado Denver, Comic Book Character Design Camp, dia 4, p. 2 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf', 'https://upload.wikimedia.org/wikipedia/commons/3/31/L%C3%A9on_Bakst_001.jpg'),
    ('des-personagem-vistas', 'desenho', 'Prancha de vistas e ações do personagem', 'Desenhe o mesmo personagem em uma pose simples, em cores, de frente, em três quartos de frente, de perfil, em três quartos de costas e de costas. Acrescente um ângulo se o outro lado tiver marcas diferentes. Complete com quatro a seis esboços das ações que ele costuma fazer. O Forge sugere alinhar olhos, ombros e quadris entre as vistas e conferir onde aparecem dois traços que tornam o personagem reconhecível.', 'Cornell CS3152, Character Turnaround · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#character-turnaround', 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Fig._Character_Design_Model_Sheet_B_%28cc%29_2017_02.jpg')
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
    ('des-mapa-valores', 'des-esferas-deroche', 0, 'David DeRoche, Drawing is Seeing, exercício 6.1 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-1-2/'),
    ('des-deroche-6', 'des-esferas-deroche', NULL, 'David DeRoche, Drawing is Seeing, exercício 6.1 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-1-2/'),
    ('des-mapa-figura', 'des-hachuras-deroche', 0, 'David DeRoche, Drawing is Seeing, exercício 6.3 · https://openoregon.pressbooks.pub/drawing/chapter/exersise-5-2-shading-of-figure/'),
    ('des-deroche-6', 'des-hachuras-deroche', NULL, 'David DeRoche, Drawing is Seeing, exercício 6.3 · https://openoregon.pressbooks.pub/drawing/chapter/exersise-5-2-shading-of-figure/'),
    ('des-deroche-5', 'des-garrafa', NULL, 'David DeRoche, Drawing is Seeing, exercício 5.1, figs. 5.13–5.34 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-1-3/'),
    ('des-mapa-observar', 'des-garrafa', 0, 'David DeRoche, Drawing is Seeing, exercício 5.1, figs. 5.13–5.34 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-1-3/'),
    ('des-deroche-5', 'des-sapatos', NULL, 'David DeRoche, Drawing is Seeing, exercício 5.4, figs. 5.52–5.54 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-4-shoes/'),
    ('des-mapa-observar', 'des-sapatos', 0, 'David DeRoche, Drawing is Seeing, exercício 5.4, figs. 5.52–5.54 · https://openoregon.pressbooks.pub/drawing/chapter/exercise-5-4-shoes/'),
    ('des-deroche-9', 'des-autorretrato', NULL, 'David DeRoche, Drawing is Seeing, exercícios 9.3 e 9.4 · https://openoregon.pressbooks.pub/drawing/chapter/1205/ · https://openoregon.pressbooks.pub/drawing/chapter/exercise-9-4-self-portrait/'),
    ('des-mapa-figura', 'des-autorretrato', 0, 'David DeRoche, Drawing is Seeing, exercícios 9.3 e 9.4 · https://openoregon.pressbooks.pub/drawing/chapter/1205/ · https://openoregon.pressbooks.pub/drawing/chapter/exercise-9-4-self-portrait/'),
    ('des-mit-cor-2', 'des-cor-fundos', NULL, 'MIT OpenCourseWare, Art of Color, sessão 2, Color Values · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mapa-cor', 'des-cor-fundos', 0, 'MIT OpenCourseWare, Art of Color, sessão 2, Color Values · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mit-cor-3', 'des-letras-cor', NULL, 'MIT OpenCourseWare, Art of Color, sessão 3, Letters: Color Transparency and Unified Space · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-mapa-compor', 'des-letras-cor', 0, 'MIT OpenCourseWare, Art of Color, sessão 3, Letters: Color Transparency and Unified Space · https://ocw.mit.edu/courses/es-298-art-of-color-spring-2005/pages/projects/'),
    ('des-cornell-char-1', 'des-personagem-brief', NULL, 'Cornell CS3152, Write a Personality and History e Sketch Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#write-a-personality-and-history'),
    ('des-mapa-personagens', 'des-personagem-brief', 1, 'Cornell CS3152, Write a Personality and History e Sketch Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#write-a-personality-and-history'),
    ('des-denver-dia-1', 'des-personagem-silhuetas', NULL, 'University of Colorado Denver, Comic Book Character Design Camp, dias 1–3, p. 1 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-mapa-personagens', 'des-personagem-silhuetas', 1, 'University of Colorado Denver, Comic Book Character Design Camp, dias 1–3, p. 1 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-cornell-char-3', 'des-personagem-pose', NULL, 'Cornell CS3152, Draw Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#draw-your-character'),
    ('des-mapa-personagens', 'des-personagem-pose', 1, 'Cornell CS3152, Draw Your Character · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#draw-your-character'),
    ('des-denver-dia-4', 'des-personagem-paleta', NULL, 'University of Colorado Denver, Comic Book Character Design Camp, dia 4, p. 2 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-mapa-personagens', 'des-personagem-paleta', 1, 'University of Colorado Denver, Comic Book Character Design Camp, dia 4, p. 2 · https://artsandmedia.ucdenver.edu/docs/librariesprovider27/lynx-camp/comic-book-character-design.pdf'),
    ('des-cornell-char-8', 'des-personagem-vistas', NULL, 'Cornell CS3152, Character Turnaround · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#character-turnaround'),
    ('des-mapa-personagens', 'des-personagem-vistas', 1, 'Cornell CS3152, Character Turnaround · https://www.cs.cornell.edu/courses/cs3152/2021sp/labs/design2/#character-turnaround')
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
    ('des-tom', 'des-hachura', 'Plano do Forge, sessões 2 e 5. Compare a sombra de uma esfera com a do modelo e depois localize os tons da figura antes de reproduzir as hachuras.'),
    ('des-estrutura', 'des-personagem-gesto', 'Plano Forge. A posição das articulações ajuda a conferir o apoio e o peso na pose característica.'),
    ('des-personagem-tracos', 'des-personagem-silhueta', 'Plano Forge. Experimente em miniatura duas maneiras de tornar visível uma escolha da ficha.'),
    ('des-personagem-silhueta', 'des-personagem-coerencia', 'Plano Forge. Volte à silhueta escolhida e confira se suas proporções continuam reconhecíveis nas vistas.'),
    ('des-cor', 'des-personagem-cor', 'Plano Forge. Compare a luminosidade do acento e da área vizinha para conferir se o detalhe aparece.')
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
    ('des-esferas-deroche', 'des-tom'),
    ('des-hachuras-deroche', 'des-hachura'),
    ('des-garrafa', 'des-medida'),
    ('des-garrafa', 'des-contorno'),
    ('des-sapatos', 'des-medida'),
    ('des-sapatos', 'des-contorno'),
    ('des-autorretrato', 'des-estrutura'),
    ('des-autorretrato', 'des-tom'),
    ('des-cor-fundos', 'des-cor'),
    ('des-letras-cor', 'des-cor'),
    ('des-letras-cor', 'des-foco'),
    ('des-personagem-brief', 'des-personagem-tracos'),
    ('des-personagem-silhuetas', 'des-personagem-silhueta'),
    ('des-personagem-pose', 'des-personagem-gesto'),
    ('des-personagem-paleta', 'des-personagem-cor'),
    ('des-personagem-vistas', 'des-personagem-coerencia'),
    ('des-personagem-vistas', 'des-personagem-gesto')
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
    ('des-mapa-figura', 'des-hachura'),
    ('des-deroche-6', 'des-tom'),
    ('des-deroche-6', 'des-hachura'),
    ('des-deroche-5', 'des-medida'),
    ('des-deroche-5', 'des-contorno'),
    ('des-deroche-9', 'des-estrutura'),
    ('des-deroche-9', 'des-tom'),
    ('des-mapa-figura', 'des-tom'),
    ('des-mit-cor-2', 'des-cor'),
    ('des-mit-cor-3', 'des-cor'),
    ('des-mapa-compor', 'des-cor'),
    ('des-mit-cor-3', 'des-foco'),
    ('des-cornell-char-1', 'des-personagem-tracos'),
    ('des-mapa-personagens', 'des-personagem-tracos'),
    ('des-denver-dia-1', 'des-personagem-silhueta'),
    ('des-mapa-personagens', 'des-personagem-silhueta'),
    ('des-cornell-char-3', 'des-personagem-gesto'),
    ('des-mapa-personagens', 'des-personagem-gesto'),
    ('des-denver-dia-4', 'des-personagem-cor'),
    ('des-mapa-personagens', 'des-personagem-cor'),
    ('des-cornell-char-8', 'des-personagem-coerencia'),
    ('des-mapa-personagens', 'des-personagem-coerencia')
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
