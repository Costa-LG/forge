# Forge

Ferramenta pessoal de prática de desenho. Para iniciar só a API, execute
`cd backend && go run .` (Go 1.23+). Consulte `GET /api/today` e registre
a conclusão com `PUT /api/days/AAAA-MM-DD` usando a data retornada.
O servidor usa a data local e grava o histórico em `backend/data/days/`.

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
| `backend/` | `make check-backend` | Módulo Go com código, `go vet`, `go test` e `gofmt` |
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
