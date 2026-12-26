---
name: domain-modeling
description: Use para resolver ambiguidades de negócio, alinhar termos entre Go, API e React Native, ou registrar vocabulário e decisões de domínio.
---

# Vocabulário do Forge

- Consulte o glossário, as decisões existentes e os usos no código e nos testes.
  Procure sinônimos e palavras com sentidos diferentes.
- Compare os conceitos com um caso concreto e um caso limite. Apresente exemplos
  hipotéticos como perguntas. Se uma divergência afetar o comportamento, leve
  a decisão ao usuário antes de alterar a regra.
- Proponha um termo por conceito, respeitando as convenções de cada linguagem.
  Preserve contratos públicos e evite renomeações fora do escopo.
- Quando a tarefa incluir documentação ou implementação, registre termos
  confirmados que resolvam ambiguidades recorrentes em `GLOSSARY.md` na raiz.
  Use [o modelo de glossário](GLOSSARY-FORMAT.md) e omita seções vazias.
  Mantenha detalhes técnicos fora das definições.
- Proponha [um registro de decisão](ADR-FORMAT.md) apenas se a escolha for
  difícil de reverter, surpreendente sem contexto e envolver alternativas reais.
  Crie documentos e diretórios só quando houver conteúdo para registrar.
