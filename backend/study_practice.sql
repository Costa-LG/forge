INSERT INTO exercises (id, topic_id, name, description, estimated_minutes) VALUES
    ('plano-proporcoes-fruta', 'desenho', 'Proporções da fruta', 'Redesenhe a fruta do primeiro estudo no mesmo ângulo. Confira a relação entre largura e altura e marque o ponto mais largo. Só então compare com o desenho anterior.', 10),
    ('plano-curvas-folha', 'desenho', 'Curvas em outra folha', 'Copie só o contorno de outra folha ou estampa. Sobreponha o decalque para conferir a curva mais difícil e redesenhe só esse trecho.', 10),
    ('plano-limite-sombra', 'desenho', 'Limite da sombra', 'Sob luz lateral, faça uma miniatura de uma fruta em três valores. Marque onde a sombra começa dentro da silhueta e confira essa borda olhando para a fruta.', 10),
    ('plano-amostras-luz', 'desenho', 'Amostras sob a mesma luz', 'Escolha outra folha ou fruta sob a mesma iluminação. Faça duas amostras e compare com o objeto. Identifique qual ficou mais clara e qual tende mais ao amarelo ou ao azul.', 10),
    ('plano-cor-tres-valores', 'desenho', 'Cor em três valores', 'Observe a fruta e reduza suas áreas a branco, cinza e preto. Sem abrir o estudo anterior, localize a maior massa escura no esboço e confira sua posição com o objeto.', 10),
    ('plano-foco-miniatura', 'desenho', 'Foco em miniatura', 'Faça duas miniaturas com as mesmas texturas e mude só o contraste da área de interesse. Veja em qual o olhar chega primeiro ao ponto escolhido.', 10),
    ('plano-relacoes-mao', 'desenho', 'Relações da mão', 'Refaça a pose da mão antes de olhar o esboço anterior. Confira uma inclinação e uma sobreposição de dedos com a mão real. Ajuste a que mais mudou o gesto.', 10),
    ('plano-entre-dedos', 'desenho', 'Contorno entre os dedos', 'Em outra pose, desenhe só dois espaços entre os dedos. Confira com a mão o formato e a largura de cada abertura.', 10),
    ('plano-recorte-miniatura', 'desenho', 'Um recorte, dois efeitos', 'Faça duas miniaturas do estudo de ateliê variando só o recorte. Aponte qual preserva melhor a relação que você quer testar e mostre onde isso aparece.', 10),
    ('plano-comparar-versoes', 'desenho', 'Comparação das versões', 'Veja as duas versões em miniatura antes de ler suas anotações. Marque onde seu olhar pousa em cada uma e aponte um contraste ou uma borda que ajude a explicar a diferença.', 10),
    ('plano-leitura-serie', 'desenho', 'Teste de leitura da série', 'Mostre a série e registre o que a pessoa nota primeiro antes de ouvir a sua intenção. Se estiver só, reveja os desenhos após um intervalo e anote sua impressão antes de ler as notas.', 10),
    ('plano-depois-critica', 'desenho', 'Uma mudança após a crítica', 'Escolha uma observação da crítica e teste uma mudança em miniatura. Compare com a série e anote um detalhe visível que melhorou ou perdeu força.', 10),
    ('plano-reteste-observacao', 'desenho', 'Reteste de observação', 'Use a foto inicial para remontar o ângulo e a luz com uma fruta do mesmo tipo. Desenhe por 10 minutos com o primeiro desenho guardado. Reserve a comparação para amanhã.', 10),
    ('plano-diagnostico-traco', 'desenho', 'Diagnóstico do traço', 'Compare a largura em relação à altura, o ponto mais largo e o limite da sombra no estudo inicial e no reteste. Escolha uma divergência, confira com o modelo e redesenhe só esse trecho.', 10),
    ('plano-transferencia-miniatura', 'desenho', 'Transferência em miniatura', 'Aplique o recurso da série a outro motivo em miniatura. Marque onde surge o efeito esperado. Reserve um motivo inédito para a revisão final.', 10);

INSERT INTO study_schedule (study_date, exercise_id) VALUES
    ('2027-01-05', 'plano-proporcoes-fruta'),
    ('2027-01-06', 'plano-curvas-folha'),
    ('2027-01-08', 'plano-limite-sombra'),
    ('2027-01-12', 'plano-amostras-luz'),
    ('2027-01-13', 'plano-cor-tres-valores'),
    ('2027-01-15', 'plano-foco-miniatura'),
    ('2027-01-19', 'plano-relacoes-mao'),
    ('2027-01-20', 'plano-entre-dedos'),
    ('2027-01-22', 'plano-recorte-miniatura'),
    ('2027-01-26', 'plano-comparar-versoes'),
    ('2027-01-27', 'plano-leitura-serie'),
    ('2027-01-29', 'plano-depois-critica'),
    ('2027-02-01', 'plano-reteste-observacao'),
    ('2027-02-02', 'plano-diagnostico-traco'),
    ('2027-02-03', 'plano-transferencia-miniatura');

UPDATE exercises
SET description = 'Desenhe uma fruta por 10 minutos. Marque o ponto mais largo e o limite da sombra. Guarde o desenho e fotografe a fruta do seu ponto de vista para remontar a pose e a luz no reteste. Copie um contorno botânico, compare com um decalque e corrija uma divergência.'
WHERE id = 'plano-contorno';

UPDATE exercises
SET description = 'Aplique o recurso visual da série a um motivo inédito, diferente do usado na miniatura de ontem. Marque onde aparece o efeito esperado e só depois abra os desenhos anteriores para comparar.'
WHERE id = 'plano-transferencia';

PRAGMA user_version = 7;
