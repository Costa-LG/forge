# Forge

Backend em Go e aplicativo em React Native com TypeScript estrito, sem Expo.
Uso pessoal para prática de habilidades, começando por desenho. Não invente requisitos de produto.

## Decisões de produto para a evolução do Forge

- O Forge planeja os treinos. Futuramente, um agente criará o plano de estudos.
- Cada exercício tem níveis próprios que avançam com o tempo de prática
  acumulado. No nível 1, a habilidade aparece como adquirida no perfil.
  Os níveis seguintes representam graus estimados de proficiência.
- A curva de XP é não linear. Cada avanço exige mais XP que o anterior.
  O grau Mestre corresponde a 5.000 horas de prática acumulada.
- Por enquanto, o XP mede consistência. A relação entre XP e tempo de
  prática, a fórmula da curva e o número de níveis ainda estão em aberto.
- As 30 horas para o nível 1 foram apenas um exemplo. Uma hora é a duração
  média prevista para os exercícios, sem garantia de tempo praticado.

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
