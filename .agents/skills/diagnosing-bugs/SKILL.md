---
name: diagnosing-bugs
description: Use para investigar falhas de causa incerta, bugs intermitentes e regressões de desempenho no backend ou no aplicativo.
---

# Diagnosticar uma falha

1. Compare o comportamento esperado com o observado. Leia o fluxo afetado.
   Proteja credenciais e dados pessoais em comandos, logs, capturas e relatos.
2. Reproduza o sintoma em ambiente isolado com um teste, uma requisição local
   ou uma sequência de ações no dispositivo. Verifique o sintoma exato.
   Para intermitências, meça falhas por tentativa. Para lentidão, obtenha uma
   medida inicial com carga e condições reproduzíveis.
3. Reduza o cenário um elemento por vez, confirmando que a mesma falha persiste.
   Se faltar acesso ao ambiente, investigue o que estiver disponível e peça
   apenas a evidência sanitizada necessária. Explicite o que permanece incerto.
4. Ordene as causas plausíveis por evidência. Para cada uma, preveja um resultado
   que possa refutá-la. Varie um fator por vez. Use o depurador ou instrumentação
   temporária localizada quando necessário.
5. Antes da correção, transforme a reprodução em teste de regressão que falhe
   pelo motivo certo, se a interface permitir. Corrija a causa e repita o teste
   e o cenário original. Compare as medidas nas mesmas condições.
6. Remova os artefatos temporários que criou, execute `make check` e informe
   causa, evidência, resultado e limitações. Diferencie hipóteses de conclusões.
