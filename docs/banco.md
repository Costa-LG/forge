# Banco de dados do Forge

A API usa SQLite local em `backend/data/forge.db`, fora do Git. O driver
`github.com/mattn/go-sqlite3` requer CGO e compilador C. O SQLite vem com o
driver. Execute `make check-backend` na raiz para testar com bancos temporários.

O backend incorpora o [esquema inicial](../backend/schema.sql) e o aplica em
uma transação ao criar o banco. A versão fica em `PRAGMA user_version`.
Reabrir o banco preserva o catálogo e as sessões. O histórico de teste em
JSON fica fora do banco.

## Como os dados se relacionam

| Tabela | Papel |
| --- | --- |
| `topics` | Áreas de prática. O catálogo começa com Desenho e Línguas. |
| `exercises` | Cada exercício pertence a um tópico. O identificador é único no catálogo. |
| `skills` | Habilidades que podem ser compartilhadas entre tópicos. |
| `skill_exercises` | Relação muitos para muitos entre habilidades e exercícios. |
| `skill_relations` | Links direcionados entre habilidades do catálogo. No seed de Desenho, a seta sugere onde reaplicar uma habilidade na prática e a referência explica a escolha. |
| `training_sessions` | Uma conclusão por data local, com exercício, duração opcional em segundos e resultado opcional de Desafio de Maestria. |
| `session_credits` | Segundos creditados por sessão e habilidade no momento da conclusão. |
| `study_schedule` | Data local e exercício planejado para a missão do dia. |
| `session_reviews` | Avaliação opcional por sessão curta, com dificuldade, resultado e data sugerida. Uma linha sem respostas registra a escolha de pular. |

A sessão referencia o exercício, que determina o tópico. O backend
divide o tempo entre os talentos vinculados ao exercício e grava
sessão e créditos juntos. Uma nova tentativa no mesmo dia preserva o
primeiro registro. As [fichas de RPG](progressao.md) derivam XP e níveis dos
segundos da sessão e dos créditos armazenados. Cada grade soma a sessão
uma vez, mesmo quando duas disciplinas contêm o mesmo exercício.

O Atlas, retornado em `rpg.atlas` por `GET /api/today` e pela conclusão
do dia, agrupa os créditos salvos por habilidade e exercício. Ele também
inclui ramos sem prática a partir do catálogo e preserva ramos de
habilidades cujo vínculo foi removido depois do treino. Nas trilhas,
o ramo usa o nível e XP integrais da missão. As fichas são derivadas do
esquema da versão 8.

A versão 6 instala o [primeiro cronograma de desenho](../backend/study_schedule.sql)
com seus exercícios. A versão 7 acrescenta as [práticas curtas](../backend/study_practice.sql)
entre as sessões principais. A versão 8 acrescenta os campos de Desafio de
Maestria e [vincula os exercícios do calendário](../backend/drawing_links.sql)
ao catálogo de desenho. A importação do catálogo também aplica esses
vínculos. A versão 9 acrescenta as [revisões de sábado e domingo](../backend/study_weekends.sql)
ao calendário de desenho. A versão 10 cria a [tabela de avaliações](../backend/review.sql).
A versão 11 acrescenta os [aquecimentos antes da primeira sessão principal](../backend/study_warmups.sql).
Línguas começa sem exercícios. Para registrar outro treino pela [API](../README.md#dados),
o exercício precisa estar cadastrado em `exercises`. Vincule as habilidades em
`skill_exercises` para que o tempo informado gere créditos. O teste
`TestPracticeAcrossTopics` demonstra esse fluxo com leitura em Línguas.

## Curadoria de um seed por tópico

A primeira entrega cobre o tópico inteiro em um único script SQL. Para cada
grade selecionada, o agente inventaria todas as disciplinas e identifica os
conteúdos, habilidades, exercícios e referências pertinentes ao tópico.
O seed deve armazenar no SQLite as grades, suas disciplinas e os vínculos
que permitem navegar por elas no fluxograma do tópico. Cada disciplina deve
continuar identificável na grade de origem, inclusive quando os materiais
disponíveis ainda não permitirem associar um exercício documentado.

O inventário acompanha o seed e aponta materiais inacessíveis e itens cuja
fundamentação ainda precisa ser verificada.

Os exercícios e habilidades do catálogo inicial são dados simulados. O
agente deve excluí-los da curadoria. A seleção parte das grades, obras e
atividades pesquisadas. Se uma fonte abordar um conceito de mesmo nome, o
agente deve defini-lo a partir da fonte, sem herdar o registro simulado
ou seus vínculos.

A descrição do tópico deve explicar seu escopo e as fontes usadas para
montá-lo. O esquema da versão 2 inclui campos de texto anuláveis para referências
bibliográficas nas demais tabelas. A validação do seed verifica a
fundamentação de cada habilidade e exercício incluído.

- Cada habilidade precisa de pelo menos um livro consultado. Identifique a
  obra e o capítulo, seção ou páginas pertinentes e explique o que a passagem
  fundamenta. Um livro listado na bibliografia de uma disciplina é uma pista
  para a pesquisa até que a passagem seja consultada.
- Cada exercício precisa de uma fonte que documente a atividade. Um plano
  de ensino ou uma lista de trabalhos da universidade pode bastar. Registre
  a instituição ou autor, o documento e a localização da atividade. Quando
  houver somente uma menção ao assunto na ementa, registre a lacuna.
- O agente pode traduzir ou reescrever o enunciado preservando a tarefa e
  as condições especificadas. Identifique estimativas de duração feitas pelo
  Forge. Exercícios criados pelo agente exigem pedido explícito do usuário.

### Grade de estudo do Forge

Ao abrir o fluxograma de um tópico, a pessoa vê primeiro a grade de estudo
do Forge. O agente organiza essa grade a partir das disciplinas pesquisadas.
Cada disciplina da grade Forge aponta para as disciplinas de origem que
contribuíram para sua composição. A pessoa também pode abrir cada grade
original e consultar sua instituição, curso, versão e períodos, conforme
disponíveis na fonte.

O vínculo entre disciplina e exercício registra onde a atividade foi
documentada. Se duas disciplinas exigem o mesmo exercício, cada vínculo
guarda sua fonte e ambos apontam para um único exercício do catálogo.
Uma habilidade comum a duas disciplinas, por si só, não permite atribuir
a ambas os mesmos exercícios.

A grade Forge admite pré-requisitos obrigatórios entre disciplinas. Uma
disciplina sem pré-requisitos fica disponível desde o início. Quando houver
pré-requisitos, o fluxograma mostra quais disciplinas precisam ser concluídas
e libera a disciplina dependente após a conclusão de todas elas. A ordem de
apresentação, sozinha, não cria uma dependência. O seed deve rejeitar ciclos
de pré-requisitos, pois impediriam o avanço na grade.

O agente pode estabelecer um pré-requisito obrigatório na grade Forge.
Para cada bloqueio que criar, deve indicar a habilidade desenvolvida na
disciplina anterior, identificar a atividade obrigatória da disciplina
seguinte que exige essa habilidade e explicar a dependência, citando o
livro e o documento da atividade. O seed registra essa justificativa no
vínculo. O fluxograma identifica a autoria do Forge ou, para um requisito
declarado por uma instituição, a instituição e o documento que o estabelece.
A ordem dos semestres pode orientar a sequência sugerida.

A conclusão de uma disciplina exige completar todas as atividades obrigatórias.
Quando a disciplina também exigir avaliação de desempenho, a conclusão depende
de atingir o critério de aprovação. O agente só inclui essa exigência quando
a fonte documenta um critério que a pessoa consegue verificar e registra
a passagem que o sustenta. Nas demais disciplinas, concluir as atividades
obrigatórias basta. Os exercícios complementares são opcionais.

### Plano de trabalho do agente

1. Receber o tópico e identificar currículos nacionais, programas de
   faculdades e cursos com material público pertinente. Registrar por que
   cada grade foi selecionada e quais áreas do tópico ela cobre.
2. Começar pelo índice oficial de cada grade. Percorrer as páginas das
   disciplinas e os documentos vinculados, inclusive PDFs. Registrar país,
   instituição, curso, versão ou data disponível, URL e localização de cada
   item. Distinguir material consultado, conteúdo apenas citado e documento
   inacessível. Conferir a lista extraída com o índice da instituição.
3. Montar primeiro as grades de origem, preservando títulos, períodos e
   pré-requisitos declarados. Em seguida, compor a grade Forge. Documentar
   a contribuição das fontes para cada disciplina e indicar quais escolhas
   de agrupamento e sequência foram feitas pelo Forge.
4. Entregar o inventário com a cobertura de cada grade, suas lacunas e um
   único seed transacional para o tópico. Usar identificadores estáveis.
   Uma colisão de nome com um registro simulado precisa ser resolvida na
   migração do catálogo antes de aplicar o seed. O nome, sozinho, é
   insuficiente para identificar a habilidade ou o exercício.
5. Validar o seed em um banco temporário com o esquema migrado. Aplicá-lo
   duas vezes e comparar o conteúdo do catálogo. Conferir as chaves
   estrangeiras, as fontes por item e a ausência de ciclos. Percorrer um
   caminho da grade Forge até a atividade e seu documento de origem.
   Verificar que sessões e créditos anteriores conservam seus registros.

A migração da versão 1 está em [catalog.sql](../backend/catalog.sql). O seed popula o catálogo;
o registro de conclusão de atividades e avaliações ocorre durante o uso do
aplicativo. Para testar o desbloqueio, simular uma disciplina com atividades
concluídas e avaliação pendente, registrar a aprovação e verificar que a
disciplina dependente fica disponível quando todos os pré-requisitos forem
atendidos.

## Armazenamento e importação

A migração acrescenta `curricula` e `subjects`. As relações
`subject_origins`, `subject_skills` e `subject_exercises` preservam a
procedência, a fundamentação das habilidades e a fonte de cada atividade.
`prerequisites` guarda a autoria e a justificativa do bloqueio.
`completed_activities` e `assessment_passes` registram o progresso pessoal.
A aprovação é autodeclarada após conferir o critério.

A versão 3 permite arquivar uma grade ao substituí-la. O fluxograma consulta
as grades ativas. Sessões, conclusões de atividades e aprovações continuam
vinculadas aos registros de origem. O seed de desenho arquiva as quatro grades
da seleção anterior ao carregar a nova.

A versão 4 acrescenta `image_url` a `topics`, `skills` e `exercises`. A migração
mantém `NULL` onde não há imagem. O seed de Desenho atualiza as URLs pelas
mesmas chaves do catálogo. O campo de tópico pertence a Desenho como um todo.
Os nós da grade são disciplinas (`subjects`).

A versão 5 permite arquivar exercícios substituídos no catálogo. Os exercícios
arquivados saem do fluxograma e deixam de aceitar novos registros. As sessões,
os créditos e as conclusões anteriores continuam associados aos mesmos IDs.

O identificador antigo da missão continua válido para sessões anteriores.
As habilidades simuladas conservam os IDs e os créditos. Habilidades
curadas têm uma chave estável própria. O importador restringe escritas ao
catálogo e compara o resultado de duas aplicações na mesma transação.
O importador rejeita ciclos entre habilidades. O vínculo de habilidade usado
no cálculo de créditos vem de `skill_exercises` e o bloqueio de disciplinas
vem de `prerequisites`.
Consulte os [comandos de importação](../README.md#curadoria-e-grades-de-estudo).
