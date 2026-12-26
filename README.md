# Forge

Base de desenvolvimento para Go e React Native sem Expo. O repositório contém
as instruções do Codex e as verificações locais. A API e o aplicativo ainda
serão criados.

## Verificar uma mudança

Na raiz do repositório, com Git, GNU Make e grep disponíveis, execute

```sh
make check
```

O comando confere a presença das instruções e os nomes das cinco skills.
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

As outras três são adaptações de [Matt Pocock, revisão 688f28b](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills)
sob [licença MIT](.agents/skills/LICENSE-mattpocock). A entrevista exige chamada
explícita. A modelagem e o diagnóstico podem ser acionados pelo contexto.
