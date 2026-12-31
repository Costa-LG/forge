# Forge

Prática pessoal de desenho com uma missão nas datas do cronograma. Cada hora
de prática registrada vale 100 XP. Consulte as [patentes e regras de
progressão](docs/progressao.md). A conclusão é autodeclarada.

## Testar no navegador

Use Go 1.23+ com CGO e compilador C, Node 22.13+ da série 22, npm e GNU Make. Na raiz, execute

```sh
npm ci --prefix mobile
make seed
make dev
```

Abra [o Forge local](http://127.0.0.1:8787). A interface web usa PrimeReact 10,
PrimeIcons e o tema Lara Dark Purple com as cores do Forge. A lógica do treino,
o Perfil, as constelações e o desenho dos cilindros são compartilhados com o app
nativo e renderizados na prévia pelo React Native Web.

Em uma data planejada, conclua a missão e recarregue a página. O saldo deve
aumentar apenas uma vez. Se informar o tempo praticado, confira o total no
Perfil. Em um dia livre, confira a data do próximo estudo em Hoje e abra a
sessão pelo Calendário. Para encerrar, use Ctrl+C.
Execute `make dev` novamente após alterar o código.

## Navegação

A partir de 800 px, a barra lateral fica visível. Em telas menores, use o menu
no topo. Em Hoje, a missão e o calendário ficam lado a lado a partir de 1090 px.
Em Seu ritmo, passe o ponteiro sobre uma data para ver o exercício e o XP.
As datas em Hoje não aceitam cliques. O ícone à direita de Seu ritmo abre
a tela Calendário. O círculo cheio indica hoje e os vazados indicam treinos anteriores.
Datas com treino realizado ou estudo planejado abrem os detalhes do dia.
Um ✓ verde indica um treino registrado. O link do treino de hoje abre a missão.
As datas sublinhadas no Calendário abrem os estudos
planejados do [primeiro ciclo de desenho](docs/planejamento.md), com horário,
duração e instruções. Em **Perfil**, cada Classe tem uma imagem própria.
A **Constelação universal** reúne as habilidades e trilhas com seus níveis.
Abra uma carta e selecione um exercício para ver seu ramo, XP e marcos
alcançados. O mesmo detalhe de habilidade abre pelos Talentos de uma Trilha
ou Missão no **Fluxograma** e pelo
aviso de subida de nível em **Hoje**. A ação **Registrar prática** abre uma
atividade em Hoje. Configurações permite ocultar o desenho da missão.
A escolha fica salva no navegador e vale durante a sessão no app nativo.

Use `make check` para conferir as rotas de progressão e os fluxos de
interface. Para revisar o [tema visual](docs/atualizacao-visual.md), abra
Perfil, Fluxograma, Hoje, Calendário e Configurações na prévia e em uma tela
pequena no app.

## Aplicativo nativo

Com a API local em execução, abra outro terminal em `mobile/`. Em Android
com SDK e aparelho ou emulador conectado, execute `adb reverse tcp:8787 tcp:8787`
e depois `npm run android`. Para o simulador iOS, em macOS com Xcode,
execute `bundle install`, `(cd ios && bundle exec pod install)` e `npm run ios`.

## Dados

Para iniciar só a API, execute `cd backend && go run .`. Consulte
`GET /api/today` e registre a conclusão com `PUT /api/days/AAAA-MM-DD`
usando a data retornada. O corpo opcional `{"minutes":60}` aceita de 1 a
1.440 minutos inteiros. A primeira conclusão é definitiva. O envio sem corpo
registra o dia de prática e rende 0 XP. As duas rotas retornam os totais
`minutes` e `skillSeconds`, o cronograma em `schedule`, o título e o XP por
data em `historyTitles` e `historyXP`, e as fichas de progressão em `rpg`.
`xp` é o saldo acumulado e `reward` é o XP efetivamente ganho hoje.
Missões com um Desafio de Maestria aceitam `masteryResult` com até 240
caracteres em registros com duração.

A API aceita também `{"exerciseId":"cilindros","minutes":60}`. O identificador
deve existir no catálogo. Com o campo omitido, a API usa o exercício
planejado para o dia. Em dias livres, chamadas diretas de conclusão ainda
podem usar o padrão histórico de cilindros.
Há uma conclusão por dia no total, independentemente do tópico.

Após concluir uma prática curta de desenho do calendário, registre a avaliação
opcional com `PUT /api/days/AAAA-MM-DD/review` na data atual. Envie
`{"difficulty":4,"result":"with_help"}` com dificuldade entre 1 e 5 e resultado
`without_help`, `with_help` ou `not_yet`. Para dispensar a avaliação, envie
`{"skip":true}`. A primeira resposta registrada vale para o dia. A API sinaliza
a pergunta pendente em `reviewPending`, retorna as respostas em `reviews` e as
sugestões por data em `reviewPlan`. O [piloto no calendário](docs/planejamento.md#piloto-de-avaliação-após-práticas-curtas)
detalha como as sugestões são escolhidas.

O servidor escuta apenas em loopback e usa o dia local do computador.
Na primeira execução cria o [banco SQLite](docs/banco.md) vazio de treinos
em `backend/data/forge.db`. As pastas de teste em `backend/data/days/`
são ignoradas. Os Desafios de Maestria registram autoavaliações.

## Componentes do frontend

O app segue Atomic Design em `mobile/components/`. A prévia em `mobile/preview/`
usa a mesma divisão e aproveita os controles do PrimeReact e a ilustração
compartilhada como átomos.

| Camada | Responsabilidade |
| --- | --- |
| `atoms` | Elementos básicos como botão, cartão e ilustração |
| `molecules` | Combinações de controles, como o aviso de erro com opção de tentar novamente |
| `organisms` | Blocos funcionais como missão e calendário |
| `templates` | Estrutura responsiva com navegação, título e saldo de XP |
| `pages` | Composição das telas, como a missão e o calendário em Hoje |

`mobile/App.tsx` e `mobile/preview/index.tsx` selecionam a tela e mantêm o
estado compartilhado entre as seções. A comunicação com a API continua em
`mobile/practice.ts`. Execute `make check-mobile` na raiz para verificar os
componentes das duas interfaces e rodar os testes do app nativo.

## Verificar uma mudança

Na raiz do repositório, com Git, GNU Make e grep disponíveis, execute

```sh
make check
```

O comando confere a presença das instruções e os nomes das seis skills.
O Git verifica espaços indevidos e marcadores de conflito em alterações
rastreadas, inclusive as preparadas para commit. Arquivos novos entram nessa
verificação após `git add`.

Cada diretório abaixo ativa automaticamente sua etapa. Uma etapa também pode
ser executada separadamente.

| Diretório | Comando | Requisitos |
| --- | --- | --- |
| `backend/` | `make check-backend` | Go com CGO e compilador C, `go vet`, `go test` e `gofmt` |
| `mobile/` | `make check-mobile` | Node, dependências instaladas e script `npm run check` com Prettier, ESLint, TypeScript e Jest sem modo interativo |

Ao alterar uma integração nativa, valide o fluxo no aparelho ou emulador
afetado. Registre a plataforma testada e qualquer limitação.

## Codex

[AGENTS.md](AGENTS.md) define a autonomia e o ciclo de testes. As skills estão
em `.agents/skills/` e acompanham o clone. Abra uma nova conversa no projeto
para usá-las. Exemplos de pedidos

- `$ponytail simplifique a implementação preservando os testes`
- `$ponytail-review revise as alterações locais, incluindo os arquivos novos`
- `$grilling questione o escopo da primeira funcionalidade`
- `$domain-modeling compare os termos que usamos na API e no aplicativo`
- `$diagnosing-bugs investigue por que o app envia duas requisições ao salvar`

As duas primeiras skills vêm de [Ponytail, revisão c018488](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills)
sob [licença MIT](.agents/skills/LICENSE). A adaptação local remove o campo
`argument-hint`, usa chamadas do Codex e deixa o relatório em português.
Nenhum plugin ou hook global é necessário.

As três seguintes são adaptações de [Matt Pocock, revisão 688f28b](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills)
sob [licença MIT](.agents/skills/LICENSE-mattpocock). A entrevista exige chamada
explícita. A modelagem e o diagnóstico podem ser acionados pelo contexto.

## Antes de publicar

A sexta skill, `$safe-push`, orienta a revisão de segurança pelo Codex.
O hook local verifica segredos no histórico e nas mensagens com
[Gitleaks](https://github.com/gitleaks/gitleaks) (testado com v8.30.1).
Se a ferramenta faltar ou detectar um segredo, o envio falha.

Em cada clone novo, instale o Gitleaks no PATH ou em `.git/tools/gitleaks`.
Se o clone usar os hooks padrão do Git e ainda não tiver um hook pre-push,
ative a verificação a partir da raiz com

```sh
ln -s ../../.agents/skills/safe-push/scripts/pre-push .git/hooks/pre-push
```

Se já houver um hook, integre o script preservando a entrada padrão de ambos.
A revisão de código pelo Codex só ocorre em envios acompanhados pelo agente.

## Curadoria e grades de estudo

Use o agente `curadoria` no Codex com um pedido como “Prepare o seed completo
de Desenho e seu inventário”. A curadoria analisa as ementas e elabora o
[plano de estudos](docs/plano-desenho.md) com o agente `aprendizagem`.
O mapa reúne as três etapas de desenho e permite consultar a fonte de cada atividade.
O [inventário de Desenho](backend/seeds/desenho.md) documenta o material
disponível no [seed](backend/seeds/desenho.sql).

Para carregar a grade de desenho no SQLite local, execute `make seed`
(equivalente a `make seed-desenho`). Depois,
`make dev` abre a aplicação e o item Fluxograma exibe primeiro a grade Forge.
A atualização arquiva as grades de desenho anteriores e preserva as conclusões registradas.
Selecione uma disciplina para consultar atividades, livros, origens e
pré-requisitos. A conclusão de uma atividade e a confirmação pessoal de um
critério ficam registradas por disciplina. A missão diária segue com seu
próprio registro de prática e XP.

Para conferir outro seed em um banco temporário, execute em `backend/`:

```sh
go run . -check-seed -seed seeds/desenho.sql
```

O importador controla a transação e verifica a reaplicação do script,
as referências e as relações do catálogo. O SQL contém as instruções de
dados. Para aplicar a um arquivo específico acrescente `-database /caminho/forge.db`
ao comando de importação. O servidor migra bancos anteriores ao abri-los.
`make check` inclui os testes de migração, importação, desbloqueio e interface.

A API expõe `GET /api/curricula`, `PUT /api/subjects/{id}/exercises/{exercise}`
e `PUT /api/subjects/{id}/approval`. As escritas aceitam repetição e retornam
204 ao confirmar ou 409 quando a atividade ou disciplina está indisponível.
A consulta traz `topicImageUrl` para o tópico e `imageUrl` para exercícios e
habilidades. Esses campos retornam `null` quando não há imagem cadastrada.
