ALTER TABLE exercises ADD COLUMN mastery_criterion TEXT;
ALTER TABLE training_sessions ADD COLUMN mastery_result TEXT;

UPDATE exercises SET mastery_criterion = CASE id
 WHEN 'cilindros' THEN 'Desenhe cinco cilindros sem modelo em ângulos inéditos. Registre quantos mantêm o eixo menor de cada elipse alinhado ao eixo central do cilindro.'
 WHEN 'plano-reteste-observacao' THEN 'Antes de consultar o primeiro desenho, marque a maior largura e o limite da sombra. Confira com a fruta e registre qual relação conseguiu recuperar e qual precisa retomar.'
 WHEN 'plano-transferencia' THEN 'Aplique o recurso a um motivo inédito. Registre onde aparece o efeito que você buscava e o que precisou ajustar.' END
WHERE id IN ('cilindros', 'plano-reteste-observacao', 'plano-transferencia');

PRAGMA user_version = 8;
