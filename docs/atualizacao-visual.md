# Plano de atualização visual do Forge

Cada tópico do catálogo aparece como uma **Classe** do mesmo **Personagem**.
Cada habilidade é um **Talento** com uma constelação própria. O primeiro piloto
é a Classe **Desenho**. A proposta usa os níveis, patentes e créditos de prática
da [progressão atual](progressao.md).

## Direção visual

- **Skyrim** inspira a leitura da progressão por um céu de estrelas ligadas.
  No Forge, os desenhos das constelações são originais. A de **Perspectiva**,
  por exemplo, pode lembrar um plano em profundidade com duas linhas que
  convergem. [Manual de Skyrim, seção Skills Menu](https://assets.ctfassets.net/rporu91m20dc/46SNPirCFGI0eC6w84UI8w/0f5b441e255a26b9371608ee71b73af3/manual_skyrim-le_x360_en-int.pdf#page=5)
- **Morrowind** inspira a ficha que reúne classe, nível e habilidades.
  **Baldur’s Gate** inspira a leitura de atributos em painéis de ficha e
  de acontecimentos em diário. [Manual de Morrowind, seção Stats Menu](https://steamcdn-a.akamaihd.net/steam/apps/22320/manuals/mwgoty_pcmanual.pdf?t=1498138106#page=10) · [Manual de Baldur’s Gate, seção Character Record](https://forums.beamdog.com/uploads/FileUpload/05/81c68bc0f572253a76ca721cb81f6a.pdf#page=47)
- **Vermis**, de Plastiboo, inspira o aspecto de guia antigo, com papel
  envelhecido, molduras finas e gravuras escuras de fantasia. A abertura do
  Perfil traz uma gravura original de um observatório em ruínas, com uma
  esfera armilar, traços em latão e fundo verde-carvão. [Vermis I, Hollow Press](https://hollow-press.net/collections/lore-game-books/products/vermis-i)

Usar verde-carvão para o céu, marfim para o texto, latão para estrelas e
cobre para ações em destaque. Reservar a tipografia serifada para títulos e
usar uma fonte sem serifa para instruções e números. A cor de papel aparece
nas telas de prática e histórico. Ilustrações, símbolos e composição seguem
a identidade do Forge.

## Como ler uma constelação

| Elemento | O que representa |
| --- | --- |
| Estrelas conectadas | Uma estrela para cada uma das nove patentes, de Recruta a Mestre, com traçado próprio do Talento. |
| Estrela preenchida ou vazada | Patente alcançada ou futura. A patente atual também recebe um anel e um rótulo. |
| Pontos ao redor da estrela atual e medidor junto ao nível | Fração de XP entre o nível atual e o próximo, inclusive quando os dois níveis estão na mesma patente. |
| Detalhe do Talento | Nome, nível, patente, XP acumulado, tempo até o próximo nível e último resultado autodeclarado de maestria, quando houver. |

No nível 0, a ficha mostra **Recruta · 0 XP** e indica que faltam 15 minutos
para o nível 1. Dez minutos creditados ao mesmo Talento deixam o medidor em
cerca de dois terços, com **16,66 XP** e cinco minutos restantes. Ao chegar
ao nível 1, a estrela **Aprendiz** se acende e o medidor passa a mostrar o
avanço rumo ao nível 2. No nível 200, a ficha mostra **Mestre · Nível máximo**
e continua exibindo o XP acumulado.

O estado precisa ser legível pela forma e pelo texto. A lista de Talentos
permite chegar ao detalhe sem tocar nos pontos do desenho. Leitores de tela
recebem um resumo com nível, patente, XP e avanço. O destaque de subida de
nível respeita a preferência por movimento reduzido.

## Telas e dados

| Tela | Atualização proposta |
| --- | --- |
| Perfil | Ficha do Personagem com nível geral, tempo e sequência de prática. Selecionar uma Classe abre seus Talentos. Selecionar um Talento abre a constelação em destaque. |
| Fluxograma | Mostrar o tópico como Classe, com nível e patente antes das Trilhas. Abrir o mesmo detalhe de Talento a partir de uma trilha ou missão e preservar os pré-requisitos e a ação de registrar prática. |
| Hoje | Tratar o treino como uma página de diário. Manter instruções, duração e registro em destaque. Após concluir, mostrar XP recebido e oferecer acesso ao Talento que subiu de nível. |
| Calendário | Aplicar o visual de diário ao histórico e à agenda, preservando data, missão, XP e acesso ao treino planejado. |
| Configurações | Aplicar a tipografia, as cores e os controles compartilhados. |

O Perfil lê `rpg.classes` por ID de tópico e as constelações leem
`rpg.talents` por ID de habilidade. O Fluxograma fornece os vínculos do
catálogo entre tópicos, trilhas, missões e habilidades. Dentro de cada
Classe, listar IDs de Talentos vinculados ao tópico uma vez. Quando um
Talento aparece em mais de uma Classe, as duas abrem a mesma ficha e o mesmo
saldo. Manter uma lista geral no Perfil para acessar também Talentos antigos
que já não aparecem nas trilhas ativas. Os dados de maestria vêm de
`rpg.mastery` e a confirmação de subida de nível vem de `rpg.levelUps`.

## Ordem de implementação

1. **Prototipar Desenho no preview web.** Montar o Perfil, a ficha da Classe
   e uma constelação de Talento com dados de exemplo. Revisar a leitura em
   tela estreita e comparar os estados de início, avanço parcial, mudança
   de patente e nível máximo.
2. **Integrar Perfil e Fluxograma no React Native.** Usar os dados do
   catálogo, reaproveitar `RPGProgress` no detalhe para os números e
   substituir a lista plana de `Talents` pela seleção de Classe e Talento.
   Aplicar o mesmo mapeamento de estados ao preview web. A primeira entrega
   usa os contratos existentes da API e os créditos gravados.
3. **Aplicar o tema ao restante da jornada.** Levar a tipografia e os
   componentes compartilhados a Hoje, Calendário e Configurações. Ligar a
   confirmação de avanço em Hoje à ficha do Talento correspondente.

## Critérios de aceite

- Abrir **Perfil → Desenho → Talento** e ver a mesma ficha ao chegar pelo
  Fluxograma. Talentos compartilhados exibem o mesmo XP em qualquer Classe.
- Registrar dez minutos na missão agendada e conferir os créditos de cada
  Talento conforme os vínculos da missão. Exercitar também uma subida de
  nível, a mudança de patente e o limite de nível 200.
- Conferir histórico sem duração, ausência de evidência de maestria e
  Classe sem Talentos. Conferir textos longos, fonte ampliada, navegação por
  teclado no preview web e VoiceOver e TalkBack no app.
- Rodar `make check` e conferir visualmente Perfil, Fluxograma e o retorno
  de Hoje no preview web e em tela pequena no app.

## Ilustração do Perfil

A gravura do [observatório](../mobile/components/assets/observatorio.jpg)
foi gerada com o ImageGen integrado e redimensionada para uso no app.

<details>
<summary>Prompt da ilustração</summary>

> Create an original horizontal feature illustration for Forge, a skill practice app with the atmosphere of an old dark fantasy dungeon guide. Antique copperplate wood engraving printed in faded brass ink on nearly black green charcoal paper. At the center-right a lone abandoned stone observatory with a gigantic open armillary sphere, rooted in a crag with ruined stairs, sparse cypress silhouettes and faint celestial sparks. Heavy hatching and ink grain, restrained olive and antique ochre only, grim and quiet. Left half and corners recede into dark near black green so interface text can overlap, no text or lettering, no borders, no logos. Original landscape and architecture, wide crop. Precise, atmospheric editorial illustration.

</details>
