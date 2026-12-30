export const drawingStudyTime = '19h';

// shortcut: datas do primeiro ciclo pessoal, até que o Forge permita editar o planejamento.
export const drawingSchedule: Record<
  string,
  { title: string; minutes: number; instructions: string } | undefined
> = {
  '2027-01-04': {
    title: 'Observação e contorno',
    minutes: 60,
    instructions:
      'Desenhe uma fruta por 10 minutos e guarde o primeiro estudo. Copie um contorno botânico, compare com um decalque e corrija uma divergência.',
  },
  '2027-01-07': {
    title: 'Valores e volume',
    minutes: 60,
    instructions:
      'Comece copiando outro contorno antes de conferir com o decalque. Desenhe uma fruta e outro objeto em três valores sob luz lateral. Compare a maior massa escura com a foto e corrija a borda que mais afeta o volume.',
  },
  '2027-01-11': {
    title: 'Cor observada',
    minutes: 60,
    instructions:
      'Prepare duas amostras de cor observada e uma da cor que dá nome ao objeto. Faça um estudo e compare as amostras com o objeto pela claridade e pela tendência ao amarelo ou ao azul.',
  },
  '2027-01-14': {
    title: 'Composição',
    minutes: 60,
    instructions:
      'Reserve 10 minutos para retomar valores com um legume e testar cor com outro objeto natural. Organize frotagens em duas composições e confira em miniatura para onde o contraste leva o olhar.',
  },
  '2027-01-18': {
    title: 'Figura humana',
    minutes: 60,
    instructions:
      'Desenhe sua mão em repouso, marcando pulso, articulações e pontas dos dedos. Confira uma inclinação e uma sobreposição com a pose e refaça a relação que mais afeta o gesto.',
  },
  '2027-01-21': {
    title: 'Investigação de ateliê · primeira versão',
    minutes: 60,
    instructions:
      'Nos primeiros 10 minutos, repita a pose da mão de outro ângulo. Escolha um motivo e uma pergunta visual, retome uma decisão de composição, faça duas miniaturas e desenvolva uma.',
  },
  '2027-01-25': {
    title: 'Investigação de ateliê · segunda versão',
    minutes: 60,
    instructions:
      'Mude uma decisão, como o recorte. Compare as duas versões lado a lado e anote o efeito observado e a ordem em que quer apresentá-las.',
  },
  '2027-01-28': {
    title: 'Apresentação e crítica',
    minutes: 60,
    instructions:
      'Apresente os dois desenhos e pergunte o que chama a atenção primeiro. Registre uma observação e escolha uma mudança para testar. Se estiver só, grave e reveja no dia seguinte.',
  },
  '2027-02-04': {
    title: 'Revisão e transferência',
    minutes: 10,
    instructions:
      'Aplique o recurso visual da série a outro tema. Marque onde aparece o efeito esperado e só depois abra os desenhos anteriores para comparar.',
  },
};
