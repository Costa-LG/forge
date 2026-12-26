---
name: safe-push
description: Use sempre antes de publicar commits do Forge com git push ou quando o usuário pedir uma revisão de segurança prévia ao envio.
---

# Publicar com revisão de segurança

1. Confirme a autorização explícita para o envio, o destino de escrita, a ref
   e o estado local. Não imprima credenciais em URLs. Atualize a referência
   remota e confira se o envio preserva o histórico. Nunca force um envio.
2. Identifique o SHA a enviar. Examine todos os commits novos, inclusive arquivos
   excluídos depois, mensagens, metadados pessoais, binários e resoluções de merge.
   Procure credenciais, dados privados, arquivos de ambiente, chaves, logs e dumps.
3. Revise o código afetado com `$ponytail-review`. Verifique permissões, controle
   de acesso, entradas externas, exposição em logs, armazenamento local, scripts
   e CI. Para dependências Go ou npm, rode respectivamente `govulncheck ./...`
   ou `npm audit` no componente. Avalie os avisos antes de continuar.
4. Execute `make check` e confirme que o hook pre-push do Forge está ativo
   conforme o README. O hook roda Gitleaks antes da transferência. Para testar
   sem enviar, passe uma atualização ao script na raiz do repositório.

   ```sh
   printf 'HEAD %s refs/heads/main 0\n' "$(git rev-parse HEAD)" | .agents/skills/safe-push/scripts/pre-push
   ```

5. Bloqueie o envio se houver risco relevante pendente ou falha de verificação.
   Informe o local e o tipo do problema sem revelar valores. Para segredos
   expostos, recomende revogação e rotação. Consulte antes de reescrever histórico.
6. Envie somente a ref autorizada e o SHA revisado, com os hooks habilitados.
   Verifique o SHA remoto e relate as verificações e eventuais limitações.
