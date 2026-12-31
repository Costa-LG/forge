# Atualização visual do Forge

O Forge usa uma direção de fantasia sombria com superfícies em carvão e
índigo, estrelas em latão e áreas de interação em cobre. A textura de pincel
pixelado aparece nos painéis e na navegação. As aberturas de seção e as
fichas de Classe usam paisagens em pixel art. Títulos usam serifa, enquanto
níveis, inscrições e dados breves usam monoespaçada.

- **Vermis**, de Plastiboo, inspira a atmosfera de guia antigo e as cenas de
  fantasia sombria. [Vermis I, Hollow Press](https://hollow-press.net/collections/lore-game-books/products/vermis-i)
- **Skyrim** inspira o céu de habilidades. Cada carta do Forge usa um
  traçado derivado dos IDs do próprio catálogo. [Manual de Skyrim, seção Skills Menu](https://assets.ctfassets.net/rporu91m20dc/46SNPirCFGI0eC6w84UI8w/0f5b441e255a26b9371608ee71b73af3/manual_skyrim-le_x360_en-int.pdf#page=5)
- **Morrowind** e **Baldur’s Gate** inspiram a ficha do Personagem e de
  suas Classes e o tratamento de diário para as missões. [Manual de Morrowind, seção Stats Menu](https://steamcdn-a.akamaihd.net/steam/apps/22320/manuals/mwgoty_pcmanual.pdf?t=1498138106#page=10) · [Manual de Baldur’s Gate, seção Character Record](https://forums.beamdog.com/uploads/FileUpload/05/81c68bc0f572253a76ca721cb81f6a.pdf#page=47)

## Classes e imagens

Cada tópico do catálogo aparece como uma Classe com ilustração, nível e
patente. A seleção de uma Classe filtra as constelações no Perfil. Voltar à
Constelação universal restaura a visão de todas as habilidades e trilhas.

As imagens estão no bundle do app e da prévia, identificadas pelo ID do
tópico. Desenho usa o [ateliê subterrâneo](../mobile/components/assets/atelier.jpg),
Línguas usa o [arquivo em ruínas](../mobile/components/assets/arquivo.jpg)
e novos tópicos usam o [observatório](../mobile/components/assets/ceu.jpg)
até receberem arte específica. A [textura de pincel](../mobile/components/assets/pincel.png)
é compartilhada pelas interfaces. Os retratos funcionam localmente com
os arquivos do app, sem migração ou download de imagens.

As três cenas foram geradas com o ImageGen integrado. Os prompts partiram
de paisagens de RPG em pixel art de 16 bits, com blocos visíveis e paletas
limitadas. O observatório usa ruínas e lua fria em carvão e violeta, o
ateliê usa cavalete e esculturas iluminados por velas, e o arquivo usa
estantes de pedra, um manuscrito e uma lanterna azul-violeta.

## Constelação universal

O Perfil mostra uma carta com nome e nível para cada habilidade e para
as trilhas do Forge com exercícios. Há busca por nome. **Design de
personagens** aparece como uma trilha com os cinco exercícios da sua
disciplina. Suas habilidades específicas também têm cartas próprias.

Dentro de uma carta, cada ramo corresponde a um exercício e cada estrela
marca um limiar de XP da [curva de progressão](progressao.md), começando
em 25 XP no nível 1 e terminando em 1.000.000 XP no nível 200. O nível 0
aparece no resumo da ficha. O nível, o XP acumulado e o tempo restante
ficam logo abaixo do desenho. Selecionar um exercício destaca seu ramo e
mostra os valores de todos os marcos, com estado alcançado ou pendente
em texto acessível.

O XP do ramo de uma habilidade vem dos créditos daquela habilidade para
aquele exercício. Uma sessão de 60 minutos dividida igualmente entre
duas habilidades ilumina em cada ramo o primeiro marco, com 50 XP para
cada habilidade. O ramo da trilha mostra o total registrado no exercício,
100 XP nesse exemplo. Os valores são duas leituras do mesmo treino.
Quando um vínculo muda, créditos históricos continuam disponíveis no ramo
que os originou. O Fluxograma e o aviso de avanço em Hoje abrem a mesma
ficha de habilidade do Perfil.

## Verificação

Use `make check` na raiz. O teste da API confere créditos repartidos, ramos
sem treino e créditos cujo vínculo foi removido. O teste de interface
percorre o mapa universal, a busca por Classe, os ramos e marcos e os links
do Fluxograma. Na prévia web, confira as cinco telas em largura de celular
e desktop e abra um ramo pelo teclado. Em dispositivo, confira a leitura
com fonte ampliada, VoiceOver ou TalkBack.
