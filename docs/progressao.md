# Progressão dos exercícios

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
