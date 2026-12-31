# Progressão RPG

O sistema de progressão foi planejado com o agente `aprendizagem`. A mesma
curva se aplica a exercícios, habilidades, tópicos, disciplinas, grades e
perfil. A patente **Mestre** chega no **nível 200**, com **1.000.000 XP**,
equivalentes a **10.000 horas** na ficha em questão.

## Como ganhar XP

Cada hora efetivamente praticada rende **100 XP**. A fórmula é
`XP = segundos de prática ÷ 36`. Dez minutos rendem 16⅔ XP, meia hora rende
50 XP e uma hora rende 100 XP. Some os segundos antes da conversão. Exiba o
saldo com até duas casas decimais, arredondado para baixo. A consistência
aparece como dias de prática e sequência de dias. Duração planejada
e conclusões sem duração rendem 0 XP.

| Ficha no Forge | Termo de RPG | De onde vem o XP |
| --- | --- | --- |
| Perfil | Personagem | Todo o tempo de prática registrado, com cada sessão contada uma vez. |
| Tópico, como Desenho | Classe | Todo o tempo nos exercícios do tópico, com cada sessão contada uma vez. |
| Disciplina ou grade | Trilha | Tempo nos exercícios vinculados àquela trilha. Uma grade conta cada sessão uma vez, mesmo que o exercício apareça em duas disciplinas da grade. |
| Exercício | Missão | Tempo efetivo praticado naquele exercício. |
| Habilidade | Talento | Tempo creditado ao talento. Para novos treinos, dividir a duração igualmente entre as habilidades vinculadas no momento do registro. |

Exemplo de uma missão de 60 minutos em Desenho com dois talentos vinculados.
O personagem, a classe e a missão exibem **+100 XP** cada. Os talentos
exibem **+50 XP** cada. Uma trilha que contém a missão também exibe
**+100 XP**. São visões da mesma sessão. O saldo do personagem sobe 100 XP.
Pré-requisitos e relações entre habilidades ficam fora do cálculo.

A divisão entre talentos usa os vínculos no momento do registro. Incluir
outras maneiras de praticar o mesmo talento preserva a taxa de XP dos
próximos treinos. Uma missão sem talentos vinculados rende XP nas demais
fichas a que pertence. Os exercícios do calendário de desenho estão
vinculados aos talentos e às disciplinas do Fluxograma. As 10.000 horas
de um talento são horas **creditadas** a ele. Se toda missão divide a
duração entre três talentos, cada um chega a Mestre após 30.000 horas de
prática conjunta.

## Níveis e patentes de maestria

O custo de cada avanço cresce à medida que o nível sobe. O nível `n` exige
`n² ÷ 4` horas acumuladas, equivalentes a `25 × n²` XP. O primeiro avanço
leva 15 minutos. O avanço do nível 199 ao 200 leva 99 h 45 min. O sistema
atribui o maior nível de 0 a 200 cujo limiar foi atingido, comparando com
`900 × n²` segundos. Entre duas patentes, o número do nível segue subindo.

| Patente | Nível inicial | Horas acumuladas | XP acumulado |
| --- | ---: | ---: | ---: |
| Recruta | 0 | 0 | 0 |
| Aprendiz | 1 | 0 h 15 min | 25 |
| Escudeiro | 5 | 6 h 15 min | 625 |
| Aventureiro | 10 | 25 h | 2.500 |
| Adepto | 25 | 156 h 15 min | 15.625 |
| Veterano | 50 | 625 h | 62.500 |
| Campeão | 100 | 2.500 h | 250.000 |
| Herói | 150 | 5.625 h | 562.500 |
| **Mestre** | **200** | **10.000 h** | **1.000.000** |

O nível para em 200. O tempo e o XP continuam acumulando. A mesma escala
permite comparar dedicação em cada ficha. Um jogador pode chegar a Mestre
em Desenho enquanto seus talentos e missões estão em patentes diferentes.

## Aprendizagem e experiência no Forge

Ao concluir uma missão, **Hoje** mostra o XP recebido e qualquer subida de
nível. O **Perfil** mostra a ficha do personagem e seus talentos. O
**Fluxograma** mostra níveis de classes, trilhas e missões. Cada ficha tem
patente, nível, XP acumulado e uma barra com o tempo até o próximo nível ou
a indicação de nível máximo.

O nível 1 concede a patente **Aprendiz**. As patentes acompanham a
dedicação. Os **Desafios de Maestria** opcionais registram o que a pessoa
conseguiu fazer após um intervalo ou em uma situação nova. No reteste de
observação, a pessoa faz o desenho com a versão anterior guardada e anota
qual relação conseguiu recuperar após conferir com a fruta. Na revisão
final, aplica a decisão visual da série a um motivo inédito e descreve o
efeito. O último resultado autodeclarado aparece na ficha dos talentos
creditados. O XP segue a duração da prática. [Aprendizagem e retenção](aprendizagem.md)

A ação **Registrar prática** em uma atividade do Fluxograma abre a missão
em Hoje, desde que ainda caiba no registro do dia. Há um registro por dia. Os pré-requisitos da grade
continuam valendo para as atividades escolhidas no Fluxograma. O calendário
mantém acesso à missão planejada na própria data.

## Histórico e piloto

Os treinos anteriores usam a duração gravada e os créditos que já tinham
sido calculados, incluindo a divisão histórica pelo número de exercícios
ligados ao talento. Dias concluídos sem duração continuam contando para a
sequência de prática. O saldo diário fixo anterior dá lugar ao XP por tempo.

Se as 36 sessões de desenho forem praticadas nas durações previstas, o
Personagem e a Classe Desenho acumulam 12 h e 40 min, cerca de 1.266,67 XP,
e chegam ao nível 7. Uma missão de uma hora chega ao nível 2. Uma missão de dez minutos
fica a cinco minutos do nível 1.

O piloto pode observar se a barra informa o avanço em treinos de dez
minutos e se o reteste e a aplicação em outro tema ajudam a escolher a
prática seguinte. A curva e os títulos são escolhas de produto.
