# Progressão dos exercícios

## Proposta de progressão RPG

Proposta elaborada com o agente `aprendizagem`, pendente de aprovação para
implementação. Aplica uma curva aos exercícios, habilidades, tópicos,
disciplinas, grades e perfil. O último nível é **Mestre, nível 200**, aos
**1.000.000 XP**, equivalentes a **10.000 horas** na ficha em questão.

### Como ganhar XP

Cada hora efetivamente praticada rende **100 XP**. A fórmula é
`XP = segundos de prática ÷ 36`. Dez minutos rendem 16⅔ XP, meia hora rende
50 XP e uma hora rende 100 XP. Some os segundos antes da conversão. Exiba o
saldo com até duas casas decimais, arredondado para baixo. A consistência
passa a aparecer como dias de prática e sequência de dias. Duração planejada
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

Para novos créditos, a proposta retira a segunda divisão, feita hoje pelo
número de exercícios do catálogo associados à habilidade. Assim, incluir
outras maneiras de praticar o mesmo talento preserva a taxa de XP dos
próximos treinos. Os créditos de habilidades já gravados mantêm seus valores.
Uma missão sem talentos vinculados rende XP nas fichas a que pertence. Para
o piloto de desenho, mapear os vínculos das missões do calendário com os
talentos e as disciplinas do fluxograma antes de aplicar a regra aos novos
treinos. As 10.000 horas de um talento são horas **creditadas** a ele. Se
toda missão divide a duração entre três talentos, cada um chega a Mestre
após 30.000 horas de prática conjunta.

### Níveis e patentes de maestria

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

### Aprendizagem e experiência no Forge

Ao concluir uma missão, **Hoje** mostra o XP recebido e qualquer subida de
nível. O **Perfil** mostra a ficha do personagem e seus talentos. O
**Fluxograma** mostra níveis de classes, trilhas e missões. Cada ficha tem
patente, nível, XP acumulado e uma barra com o tempo até o próximo nível ou
a indicação de nível máximo.

O agente propõe substituir a indicação de habilidade adquirida no nível 1
pela patente **Aprendiz**. Para avaliar uma habilidade, sugere um
**Desafio de Maestria** opcional, com um critério observável e uma tentativa
depois de um intervalo ou em uma situação nova.
Em perspectiva, por exemplo, verificar quantas elipses mantêm os eixos
alinhados ao aplicar o recurso a objetos em ângulos inéditos. O resultado
fica na ficha do talento e ajuda a escolher a próxima missão. O XP segue a
duração da tentativa e os pré-requisitos do fluxograma seguem suas regras.
[Aprendizagem e retenção](aprendizagem.md) · [Soderstrom e Bjork](https://pubmed.ncbi.nlm.nih.gov/25910388/)

### Adoção e piloto

1. Converter o histórico com duração registrada na taxa proposta. Dias sem
   duração permanecem no histórico de consistência. Os 100 XP fixos por dia
   dão lugar ao XP por tempo, e o crédito histórico de cada habilidade vem
   dos segundos gravados na sessão.
2. Validar a curva e os saldos com o calendário de desenho. Se as 24
   sessões forem praticadas nas durações estimadas, o personagem e o tópico
   Desenho acumulam 10 h 40 min, 1.066⅔ XP e chegam ao nível 6. Uma missão de
   uma hora chega ao nível 2. Uma missão de dez minutos fica a cinco minutos
   do nível 1. Conferir os segundos imediatamente antes e no momento dos
   limiares de Aprendiz e Mestre, a soma de créditos fracionários, a
   preservação dos créditos antigos e a contagem única de sessões repetidas
   ou vinculadas a mais de uma disciplina da grade.
3. No piloto, observar se a barra informa o avanço em treinos de 10 minutos,
   se as trilhas agrupam as missões esperadas e se as revisões do calendário
   fornecem evidências úteis para decidir a prática seguinte. A curva, os
   títulos e o ritmo de recompensas são escolhas de produto para testar.

## Decisões de produto

Cada exercício tem níveis próprios. O tempo de prática acumulado no exercício
determina a progressão. Ao alcançar o nível 1, a habilidade aparece como
adquirida no perfil. Os níveis seguintes representam graus estimados de
proficiência. O grau **Mestre** corresponde a **10.000 horas** acumuladas.

O XP mede consistência. A curva de XP é não linear e cada avanço exige mais
XP que o anterior. Horas e XP, por si só, não comprovam domínio.

A [revisão da plataforma](plataforma.md) propõe separar níveis de prática e
evidências de competência. A mudança de significado depende de aprovação.

## Distribuição do tempo entre habilidades

Exercícios e habilidades têm relação muitos para muitos. Para cada exercício
realizado, registre o tempo efetivo uma única vez. Calcule o crédito de
progressão de cada habilidade em duas etapas.

1. Divida o tempo do exercício igualmente entre as habilidades associadas.
2. Divida a parcela de cada habilidade pelo número de exercícios distintos
   associados a ela no catálogo, incluindo o exercício realizado.

Exemplo hipotético para 60 minutos de cilindros com três habilidades associadas.

| Habilidade | Parcela inicial | Exercícios associados | Crédito |
| --- | ---: | ---: | ---: |
| Perspectiva | 20 min | 1 | 20 min |
| Percepção espacial | 20 min | 2 | 10 min |
| Coordenação motora | 20 min | 3 | 6 min 40 s |

A sessão soma 60 minutos de prática e gera 36 minutos e 40 segundos de
crédito entre as habilidades. A diferença não é redistribuída. Se cilindros
for o único exercício de coordenação motora, ela recebe os 20 minutos inteiros.

A primeira conclusão do dia fixa os créditos conforme os vínculos daquele
momento. Alterações do catálogo afetam apenas os próximos treinos. O perfil
soma os créditos armazenados e arredonda para segundos só na exibição.

O [catálogo inicial](../backend/schema.sql) tem apenas cilindros, associado
às três habilidades acima. Hoje, 60 minutos geram 20 minutos para cada uma.
A conclusão sem duração mantém o XP diário sem acrescentar tempo ou crédito.

## Curva proposta para teste

A proposta do agente aprendizagem distribui as 10.000 horas em **200 níveis**.
O primeiro exige 5 horas. Cada avanço acrescenta cerca de 27 minutos à
duração do anterior, até chegar a 95 horas do nível 199 ao 200.

Para um nível inteiro `n` de 0 a 200, as horas acumuladas e as horas necessárias
para passar de `n − 1` a `n` são, respectivamente,

- `H(n) = 5n + 45n(n − 1)/199`
- `ΔH(n) = 5 + 90(n − 1)/199`, para `n ≥ 1`

O nível é o maior `n` para o qual o tempo acumulado alcançou `H(n)`.
Use o valor exato para comparar e arredonde apenas para exibição.

| Nível | Horas acumuladas | Horas desde o nível anterior | Saldo ao fim do dia (XP) |
| ---: | ---: | ---: | ---: |
| 1 | 5,00 | 5,00 | 500 |
| 2 | 10,45 | 5,45 | 1.100 |
| 5 | 29,52 | 6,81 | 3.000 |
| 10 | 70,35 | 9,07 | 7.100 |
| 25 | 260,68 | 15,85 | 26.100 |
| 50 | 804,02 | 27,16 | 80.500 |
| 100 | 2.738,69 | 49,77 | 273.900 |
| 150 | 5.804,02 | 72,39 | 580.500 |
| 200 | 10.000,00 | 95,00 | 1.000.000 |

### Por que testar 200 níveis?

Com uma hora diária no mesmo exercício, dá para alcançar o nível 5 em
30 dias. Com 100 níveis e a fórmula alternativa `H(n) = 10n^1,5`, o primeiro
nível levaria 10 horas e o último avanço quase 150 horas. A proposta de
200 níveis encurta a espera nos dois extremos.

Mesmo assim, Mestre leva cerca de **27,4 anos** a uma hora diária no mesmo
exercício. Se o plano alternar exercícios, o prazo aumenta. Por isso, vale
mostrar também quanto falta para o próximo nível.

### Como interpretar o XP

Para uma hora diária, a curva teórica de XP acumulado é
`X(n) = 100 × H(n)`. O primeiro avanço custa 500 XP e o último, 9.500 XP.
O custo cresce cerca de 45,23 XP por nível. Essa é uma referência contínua
para comparar os níveis.

A [versão atual](../README.md) concede 100 XP por dia concluído. A tabela
supõe uma sessão de uma hora por dia no mesmo exercício, com saldo inicial
zero. Ao fim do primeiro dia em que o nível é alcançado, o saldo é
`100 × teto(H(n))`. O teto arredonda as horas para dias inteiros nesse cenário.

Esse saldo ilustra o ritmo e pode ter incrementos iguais em níveis vizinhos.
A proposta mantém o tempo efetivo como critério de nível. Por exemplo, cinco
sessões de uma hora e dez de meia hora em dias distintos levam ao nível 1
com 500 e 1.000 XP, respectivamente. A [duração planejada](planejamento.md)
não informa quanto tempo foi praticado.

Continua em aberto se o XP será um requisito adicional para avançar. Exigir
aumentos estritos de XP por nível requer definir como tratar sessões de
duração variável e dias com mais de um exercício.

## Como avaliar a proposta

As 5 horas iniciais e os 200 níveis são hipóteses de produto. Compare o
ritmo de recompensas com a frequência real de cada exercício. Com três
sessões de dez minutos por semana, o primeiro avanço leva dez semanas.
Ao alternar dois exercícios equivalentes, o tempo fica dividido mesmo que
a pessoa aplique a mesma habilidade em ambos.

Avalie a utilidade da curva para motivação separadamente das
[evidências de aprendizagem](aprendizagem.md). A curva sozinha não permite
prever quando a pessoa conseguirá executar uma tarefa nova ou retomá-la
após um intervalo.
