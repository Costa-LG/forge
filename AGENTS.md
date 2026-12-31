# Forge

Backend em Go e aplicativo em React Native com TypeScript estrito, sem Expo.
Uso pessoal para prática de habilidades, começando por desenho. Não invente requisitos de produto.

## Referências por tópico

Consulte os tópicos relevantes antes de propor ou implementar mudanças.
Registre decisões aprovadas no documento do assunto e atualize este índice
quando criar um tópico.

- [Proposta de revisão da plataforma e piloto](docs/plataforma.md)
- [Progressão, XP e proficiência](docs/progressao.md)
- [Plano de atualização visual e constelações](docs/atualizacao-visual.md)
- [Planejamento e duração dos treinos](docs/planejamento.md)
- [Aprendizagem, prática e retenção com o agente `aprendizagem`](docs/aprendizagem.md)
- [Plano de estudos de desenho e mapa de tópicos](docs/plano-desenho.md)
- [Agente de curadoria curricular](.codex/agents/curadoria.toml)
- [Banco SQLite, tópicos e catálogo](docs/banco.md)
- [Funcionamento atual, execução e testes](README.md)

## Autonomia

- Resolva decisões locais, testes, correções e refatorações pequenas por conta própria.
- Consulte o usuário antes de mudar requisitos, introduzir um padrão arquitetural ou dependência de produção, quebrar um contrato público ou executar uma ação destrutiva.
- Preserve alterações alheias. Mantenha cada mudança focada no pedido.
- Após validar cada mudança, faça um commit local pequeno e coeso seguindo Conventional Commits. Inclua apenas arquivos e trechos da tarefa.
- Use `$safe-push` antes de cada envio. Execute `git push` somente com autorização explícita do usuário.

## Desenvolvimento

1. Leia o fluxo afetado e identifique o resultado observável. Use a skill local
   `$ponytail` no nível padrão para escolher a solução mais simples e legível.
2. Para mudanças de comportamento, escreva um teste pela interface pública.
   Confirme que falha pelo motivo esperado, implemente o mínimo e simplifique.
   Para bugs, reproduza a falha primeiro. Para ajustes visuais, confira a tela.
3. Em Go, prefira a biblioteca padrão e tipos concretos. Trate erros perto da
   origem. No mobile, mantenha estado perto de quem o usa e derive valores
   durante a renderização quando possível.
4. Execute os testes afetados e `make check`. Ao criar cada componente, inclua
   suas verificações no comando e documente como executá-las.
5. Revise alterações e arquivos novos. Use `$ponytail-review` em mudanças
   relevantes. Corrija os problemas confirmados e repita os testes afetados.
   Informe o resultado, o que verificou e o que ficou sem validação.
