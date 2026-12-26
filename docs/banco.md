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
| `skill_relations` | Pares de habilidades pai e filha. A relação não propaga créditos. |
| `training_sessions` | Uma conclusão por data local, com exercício e duração opcional em segundos. |
| `session_credits` | Segundos creditados por sessão e habilidade no momento da conclusão. |

A sessão referencia o exercício, que determina o tópico. Para uma habilidade
compartilhada, o [cálculo dos créditos](progressao.md) conta exercícios de todos
os tópicos. A sessão e os créditos são gravados juntos. Uma nova tentativa
no mesmo dia preserva o primeiro registro. XP e totais são derivados dos dados.

A interface continua com a missão de cilindros em Desenho. Línguas começa
sem exercícios. Para registrar outro treino pela [API](../README.md#dados),
o exercício precisa estar cadastrado em `exercises`. Vincule as habilidades em
`skill_exercises` para que o tempo informado gere créditos. O teste
`TestPracticeAcrossTopics` demonstra esse fluxo com leitura em Línguas.
