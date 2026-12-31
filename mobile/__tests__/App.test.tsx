import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import App from '../App';
import { type Day, type Rank } from '../practice';

const recruit: Rank = {
  name: 'Personagem',
  level: 0,
  title: 'Recruta',
  xp: 0,
  remaining: 900,
  fraction: 0,
};
const today: Day = {
  date: '2026-12-25',
  xp: 0,
  minutes: 0,
  skillSeconds: {},
  done: false,
  reward: 0,
  historyXP: {},
  streak: 0,
  rpg: {
    character: recruit,
    classes: {},
    grades: {},
    trails: {},
    missions: {},
    talents: {},
    mastery: {},
    levelUps: [],
  },
  history: [],
};
const testSchedule = {
  '2027-01-04': {
    id: 'contorno',
    title: 'Observação e contorno',
    minutes: 60,
    instructions: 'Desenhe uma fruta.',
  },
  '2027-02-04': {
    id: 'transferencia',
    title: 'Revisão e transferência',
    minutes: 10,
    instructions: 'Aplique o recurso a outro tema.',
  },
};
const reply = (body: typeof today) => ({ ok: true, json: async () => body });
const request = jest.fn();
beforeEach(() => {
  globalThis.fetch = request.mockReset();
});
it('conclui a missão e mostra o saldo confirmado pela API', async () => {
  request
    .mockResolvedValueOnce(reply(today))
    .mockResolvedValueOnce(reply({ ...today, xp: 100, done: true }));
  render(<App />);
  fireEvent.press(await screen.findByText('Concluir missão'));
  expect(await screen.findByText('100 XP')).toBeVisible();
  expect(request).toHaveBeenLastCalledWith(
    expect.stringContaining('/api/days/2026-12-25'),
    expect.objectContaining({ method: 'PUT' }),
  );
  expect(screen.queryByText('Concluir missão')).toBeNull();
});
it('permite recarregar após falha', async () => {
  request
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce(reply(today));
  render(<App />);
  fireEvent.press(await screen.findByText('Tentar novamente'));
  expect(await screen.findByText('Concluir missão')).toBeVisible();
});
it('confere o saldo após perda da resposta sem repetir a gravação', async () => {
  request
    .mockResolvedValueOnce(reply(today))
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce(reply({ ...today, xp: 100, done: true }));
  render(<App />);
  fireEvent.press(await screen.findByText('Concluir missão'));
  fireEvent.press(await screen.findByText('Tentar novamente'));
  expect(await screen.findByText('100 XP')).toBeVisible();
  expect(request).toHaveBeenLastCalledWith(
    expect.stringContaining('/api/today'),
  );
});
it('navega pelo histórico e abre o treino pelo fluxograma', async () => {
  request.mockResolvedValueOnce(
    reply({
      ...today,
      xp: 100,
      history: ['2026-12-11'],
      historyXP: { '2026-12-11': 37.5 },
    }),
  );
  render(<App />);
  await screen.findByText('Concluir missão');
  function open(label: string) {
    const menu = screen.queryByLabelText('Abrir menu');
    if (menu) {
      fireEvent.press(menu);
    }
    fireEvent.press(screen.getByText(label));
  }
  open('Calendário');
  expect(screen.getByLabelText('11/12/2026, treino concluído')).toBeVisible();
  open('Perfil');
  expect(screen.getByText('11/12/2026')).toBeVisible();
  open('Configurações');
  const illustration = screen.getByLabelText('Exibir ilustração');
  expect(illustration).toHaveProp('value', true);
  fireEvent(illustration, 'valueChange', false);
  request.mockResolvedValueOnce({ ok: true, json: async () => [] });
  open('Fluxograma');
  fireEvent.press(await screen.findByText('Abrir missão'));
  expect(screen.getByText('Concluir missão')).toBeVisible();
  open('Configurações');
  expect(screen.getByLabelText('Exibir ilustração')).toHaveProp('value', false);
});

it('mostra o resultado de cada dia e abre o exercício sem registrar treino', async () => {
  request.mockResolvedValueOnce(
    reply({
      ...today,
      history: ['2026-12-11'],
      historyXP: { '2026-12-11': 37.5 },
      xp: 37.5,
    }),
  );
  render(<App />);
  await screen.findByText('Concluir missão');
  const menu = screen.queryByLabelText('Abrir menu');
  if (menu) fireEvent.press(menu);
  fireEvent.press(screen.getByText('Calendário'));
  fireEvent.press(screen.getByLabelText('11/12/2026, treino concluído'));
  expect(screen.queryByText('11/12/2026')).toBeNull();
  expect(screen.getByText('✓ 37,5 XP')).toHaveStyle({ color: '#b2d397' });
  fireEvent.press(screen.getByText('Fechar'));
  const missed = screen.getByLabelText('24/12/2026');
  expect(missed).toBeDisabled();
  fireEvent.press(missed);
  expect(screen.queryByText('Fechar')).toBeNull();
  fireEvent.press(screen.getByLabelText('25/12/2026, hoje'));
  expect(screen.queryByText('+100 XP')).toBeNull();
  fireEvent.press(
    screen.getByRole('link', { name: 'Cilindros em perspectiva' }),
  );
  expect(screen.getByText('Concluir missão')).toBeVisible();
  expect(request).toHaveBeenCalledTimes(1);
});

it('em Hoje mostra o treino só no hover e abre o calendário pelo ícone', async () => {
  request.mockResolvedValueOnce(
    reply({
      ...today,
      history: ['2026-12-11'],
      historyXP: { '2026-12-11': 37.5 },
    }),
  );
  render(<App />);
  const date = await screen.findByLabelText('11/12/2026, treino concluído');
  fireEvent.press(date);
  expect(screen.queryByText('Fechar')).toBeNull();
  expect(screen.queryByText(/de treino no mês/)).toBeNull();
  const pointer = {
    pointerType: 'mouse',
    clientX: 100,
    clientY: 100,
    offsetX: 8,
    offsetY: 9,
  };
  fireEvent(date, 'pointerEnter', { nativeEvent: pointer });
  expect(screen.getByTestId('day-preview')).toHaveStyle({
    left: 44,
    top: 44,
  });
  fireEvent(date, 'pointerMove', {
    nativeEvent: { ...pointer, clientX: 105, offsetX: 13 },
  });
  expect(screen.getByTestId('day-preview')).toHaveStyle({
    left: 44,
    top: 44,
  });
  expect(screen.queryByText('11/12/2026')).toBeNull();
  expect(screen.getByText('✓ 37,5 XP')).toBeVisible();
  expect(screen.getAllByText('Cilindros em perspectiva')).toHaveLength(2);
  fireEvent(date, 'pointerLeave');
  expect(screen.queryByText('✓ 37,5 XP')).toBeNull();
  fireEvent.press(screen.getByRole('button', { name: 'Abrir calendário' }));
  expect(screen.queryByText(/de treino no mês/)).toBeNull();
  fireEvent.press(screen.getByLabelText('11/12/2026, treino concluído'));
  expect(screen.getByText('Fechar')).toBeVisible();
});

it('mostra o estudo do cronograma como missão do dia', async () => {
  const scheduled = { ...today, date: '2027-01-04', schedule: testSchedule };
  request.mockResolvedValueOnce(reply(scheduled)).mockResolvedValueOnce(
    reply({
      ...scheduled,
      done: true,
      history: [scheduled.date],
      historyTitles: { [scheduled.date]: 'Observação e contorno' },
      xp: 100,
    }),
  );
  render(<App />);
  expect(await screen.findByText('Observação e contorno')).toBeVisible();
  expect(screen.getByText('Desenhe uma fruta.')).toBeVisible();
  expect(screen.queryByText('Cilindros em perspectiva')).toBeNull();
  fireEvent.press(screen.getByText('Concluir missão'));
  expect(await screen.findByText('✓ Missão concluída')).toBeVisible();
  expect(screen.getByText('Observação e contorno')).toBeVisible();
});

it('abre estudos planejados no calendário sem registrar prática', async () => {
  request.mockResolvedValueOnce(
    reply({ ...today, date: '2027-01-05', schedule: testSchedule }),
  );
  render(<App />);
  expect(
    await screen.findByText('Sem estudo planejado para hoje'),
  ).toBeVisible();
  expect(
    screen.getByText(/04\/02\/2027.*Revisão e transferência/),
  ).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'Abrir calendário' }));
  expect(screen.getByLabelText('06/01/2027')).toBeDisabled();
  fireEvent.press(screen.getByLabelText('04/01/2027, estudo planejado'));
  expect(screen.getByText('Observação e contorno')).toBeVisible();
  expect(screen.getByText('19h · 60 min · horário de Brasília')).toBeVisible();
  expect(screen.queryByText('+100 XP')).toBeNull();
  fireEvent.press(screen.getByText('Fechar'));
  fireEvent.press(screen.getByRole('button', { name: 'Próximo mês' }));
  fireEvent.press(screen.getByLabelText('04/02/2027, estudo planejado'));
  expect(screen.getByText('Revisão e transferência')).toBeVisible();
  expect(screen.getByText('19h · 10 min · horário de Brasília')).toBeVisible();
  expect(request).toHaveBeenCalledTimes(1);
});

it('registra minutos e mostra os créditos confirmados no perfil', async () => {
  request.mockResolvedValueOnce(reply(today)).mockResolvedValueOnce(
    reply({
      ...today,
      done: true,
      xp: 100,
      history: [today.date],
      minutes: 60,
      reward: 100,
      skillSeconds: { 'Coordenação motora': 400 },
      rpg: {
        ...today.rpg,
        character: {
          ...recruit,
          level: 2,
          title: 'Aprendiz',
          xp: 100,
          remaining: 4500,
        },
        talents: {
          k: {
            ...recruit,
            name: 'Coordenação motora',
            xp: 400 / 36,
            remaining: 500,
          },
        },
        levelUps: [
          {
            id: 'character',
            kind: 'Personagem',
            name: 'Personagem',
            title: 'Aprendiz',
            level: 2,
          },
        ],
      },
    }),
  );
  render(<App />);
  const input = await screen.findByLabelText('Tempo de prática (minutos)');
  fireEvent.changeText(input, '0');
  fireEvent.press(screen.getByText('Concluir missão'));
  expect(request).toHaveBeenCalledTimes(1);
  fireEvent.changeText(input, '60');
  fireEvent.press(screen.getByText('Concluir missão'));
  expect(await screen.findByText('Subiu de nível')).toBeVisible();
  expect(screen.getByText('+100 XP')).toBeVisible();
  expect(request).toHaveBeenLastCalledWith(
    expect.stringContaining('/api/days/'),
    expect.objectContaining({ body: JSON.stringify({ minutes: 60 }) }),
  );
  const menu = screen.queryByLabelText('Abrir menu');
  if (menu) fireEvent.press(menu);
  fireEvent.press(screen.getByText('Perfil'));
  expect(screen.getByText(/60 min/)).toBeVisible();
  fireEvent.press(
    screen.getByRole('button', { name: 'Talento Coordenação motora' }),
  );
  expect(
    screen.getByRole('header', { name: 'Coordenação motora' }),
  ).toBeVisible();
  expect(screen.getByText(/Nível 1 em 8 min 20 s/)).toBeVisible();
  expect(screen.getByText(/Aprendiz · Nível 2 · 100 XP/)).toBeVisible();
});

it('mostra a grade e a justificativa do bloqueio', async () => {
  request.mockResolvedValueOnce(reply(today)).mockResolvedValueOnce({
    ok: true,
    json: async () => [
      {
        id: 'f',
        kind: 'forge',
        name: 'Grade de teste',
        topic: 'Desenho',
        subjects: [
          {
            id: 'b',
            name: 'Estudo seguinte',
            available: 0,
            complete: 0,
            skills: [],
            activities: [],
            origins: [],
            requires: [
              {
                id: 'a',
                name: 'Estudo inicial',
                author: 'Forge',
                reason: 'O estudo usa o contorno.',
                source: 'Manual',
                complete: 0,
              },
            ],
          },
        ],
      },
    ],
  });
  render(<App />);
  await screen.findByText('Concluir missão');
  const menu = screen.queryByLabelText('Abrir menu');
  if (menu) fireEvent.press(menu);
  fireEvent.press(screen.getByText('Fluxograma'));
  fireEvent.press(await screen.findByText(/Estudo seguinte/));
  expect(await screen.findByText(/O estudo usa o contorno/)).toBeVisible();
});

it('registra a prática escolhida no fluxograma com o desafio opcional', async () => {
  const mission = {
    id: 'retomar',
    name: 'Reteste de contorno',
    description: 'Desenhe outra folha.',
    criterion: 'Registre qual curva exigiu ajuste.',
    skills: [],
    practiceAvailable: 1,
  };
  request
    .mockResolvedValueOnce(reply({ ...today, schedule: {} }))
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          id: 'f',
          kind: 'forge',
          name: 'Grade de teste',
          topic: 'Desenho',
          subjects: [
            {
              id: 'a',
              name: 'Estudo de contorno',
              available: 1,
              complete: 0,
              skills: [],
              activities: [mission],
              origins: [],
              requires: [],
            },
          ],
        },
      ],
    })
    .mockResolvedValueOnce(
      reply({
        ...today,
        done: true,
        xp: 50 / 3,
        reward: 50 / 3,
        schedule: {},
        todayMission: mission.id,
        history: [today.date],
        historyTitles: { [today.date]: mission.name },
        historyXP: { [today.date]: 50 / 3 },
      }),
    );
  render(<App />);
  await screen.findByText('Sem estudo planejado para hoje');
  const menu = screen.queryByLabelText('Abrir menu');
  if (menu) fireEvent.press(menu);
  fireEvent.press(screen.getByText('Fluxograma'));
  fireEvent.press(await screen.findByText('Estudo de contorno'));
  fireEvent.press(screen.getByText('Registrar prática'));
  expect(await screen.findByText(mission.criterion)).toBeVisible();
  fireEvent.changeText(
    screen.getByLabelText('Resultado do Desafio de Maestria'),
    'A curva mais larga.',
  );
  expect(screen.getByText('Concluir missão')).toBeDisabled();
  fireEvent.changeText(
    screen.getByLabelText('Tempo de prática (minutos)'),
    '10',
  );
  fireEvent.press(screen.getByText('Concluir missão'));
  expect(await screen.findByText('✓ Missão concluída')).toBeVisible();
  expect(screen.getByText('+16,66 XP')).toBeVisible();
  expect(request).toHaveBeenLastCalledWith(
    expect.stringContaining('/api/days/'),
    expect.objectContaining({
      body: JSON.stringify({
        minutes: 10,
        exerciseId: mission.id,
        masteryResult: 'A curva mais larga.',
      }),
    }),
  );
});

it('abre a mesma constelação de um talento compartilhado pelo Perfil e pelo Fluxograma', async () => {
  const talent = { id: 42, name: 'Perspectiva' };
  const subject = {
    id: 'volume',
    name: 'Volume',
    period: 'Fundamentos',
    available: 1,
    complete: 0,
    requires: [],
    origins: [],
    skills: [talent],
    activities: [{ id: 'cubos', name: 'Cubos', skills: [talent] }],
  };
  const grades = ['desenho', 'pintura'].map(topicId => ({
    id: topicId,
    topicId,
    topic: topicId === 'desenho' ? 'Desenho' : 'Pintura',
    name: 'Grade de ' + topicId,
    kind: 'forge',
    subjects: [subject],
  }));
  const day = {
    ...today,
    rpg: {
      ...today.rpg,
      classes: {
        desenho: { ...recruit, name: 'Desenho' },
        pintura: { ...recruit, name: 'Pintura' },
        escultura: { ...recruit, name: 'Escultura' },
      },
      atlas: {
        classes: { desenho: ['42'], pintura: ['42'] },
        talents: { 42: [{ id: 'cubos', xp: 50, level: 1 }] },
        trails: {
          design: {
            topicId: 'desenho',
            branches: [{ id: 'cubos', xp: 100, level: 2 }],
          },
        },
      },
      trails: {
        design: { ...recruit, name: 'Design de personagens', level: 2 },
      },
      missions: {
        cubos: { ...recruit, name: 'Desenhar cubos', xp: 100, level: 2 },
      },
      talents: {
        mestre: {
          ...recruit,
          name: 'Gesto arquivado',
          level: 200,
          title: 'Mestre',
          xp: 1_000_000,
          remaining: 0,
          fraction: 1,
        },
        42: {
          ...recruit,
          name: talent.name,
          level: 1,
          title: 'Aprendiz',
          xp: 50,
          remaining: 1800,
          fraction: 1 / 3,
        },
      },
    },
  };
  request.mockImplementation(async (url: string) =>
    url.endsWith('/api/curricula')
      ? { ok: true, json: async () => grades }
      : reply(day),
  );
  render(<App />);
  await screen.findByText('Concluir missão');
  function open(name: string) {
    const menu = screen.queryByLabelText('Abrir menu');
    if (menu) fireEvent.press(menu);
    fireEvent.press(screen.getByRole('button', { name }));
  }
  open('Perfil');
  expect(
    screen.getByRole('header', { name: 'Constelação universal' }),
  ).toBeVisible();
  fireEvent.press(
    screen.getByRole('button', { name: 'Trilha Design de personagens' }),
  );
  fireEvent.press(
    screen.getByRole('button', { name: 'Desenhar cubos, 100 XP' }),
  );
  expect(screen.getByLabelText('25 XP, alcançado')).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'Fechar constelação' }));
  fireEvent.press(screen.getByRole('button', { name: 'Classe Desenho' }));
  expect(
    await screen.findAllByRole('button', { name: 'Talento Perspectiva' }),
  ).toHaveLength(1);
  fireEvent.press(screen.getByRole('button', { name: 'Talento Perspectiva' }));
  expect(screen.getByText('Aprendiz · Nível 1 · 50 XP')).toBeVisible();
  fireEvent.press(
    screen.getByRole('button', { name: 'Desenhar cubos, 50 XP' }),
  );
  expect(screen.getByLabelText('25 XP, alcançado')).toBeVisible();
  expect(screen.getByLabelText('625 XP, pendente')).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'Fechar constelação' }));
  fireEvent.press(screen.getByRole('button', { name: 'Classe Escultura' }));
  expect(
    screen.getByText('Nenhum talento vinculado a esta classe.'),
  ).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'Classe Pintura' }));
  fireEvent.press(screen.getByRole('button', { name: 'Talento Perspectiva' }));
  expect(screen.getByText('Aprendiz · Nível 1 · 50 XP')).toBeVisible();

  fireEvent.press(screen.getByRole('button', { name: 'Fechar constelação' }));
  open('Fluxograma');
  fireEvent.press(await screen.findByRole('button', { name: /Volume/ }));
  fireEvent.press(
    screen.getByRole('button', { name: 'Abrir constelação de Perspectiva' }),
  );
  expect(await screen.findByText('Aprendiz · Nível 1 · 50 XP')).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'Fechar constelação' }));
  expect(screen.getByRole('button', { name: 'Classe Desenho' })).toHaveProp(
    'accessibilityState',
    { selected: true },
  );
  open('Perfil');
  expect(screen.getByRole('header', { name: 'Personagem' })).toBeVisible();
  await screen.findByRole('button', { name: 'Talento Perspectiva' });
  fireEvent.press(
    screen.getByRole('button', { name: 'Talento Gesto arquivado' }),
  );
  expect(screen.getByText('Mestre · Nível 200 · 1.000.000 XP')).toBeVisible();
  expect(screen.getByText('Nível máximo')).toBeVisible();
});

it('oferece avaliação opcional após a prática e mostra a revisão sugerida', async () => {
  const date = '2027-01-09';
  const study = {
    id: 'fruta',
    title: 'Proporções da fruta',
    minutes: 10,
    instructions: 'Confira a relação entre largura e altura.',
  };
  const planned: Day = {
    ...today,
    date,
    schedule: { [date]: study, '2027-01-12': testSchedule['2027-02-04'] },
  };
  const done = { ...planned, done: true, history: [date], reviewPending: true };
  request
    .mockResolvedValueOnce(reply(planned))
    .mockResolvedValueOnce(reply(done))
    .mockResolvedValueOnce(
      reply({
        ...done,
        reviewPending: false,
        reviews: {
          [date]: {
            difficulty: 4,
            result: 'with_help',
            nextDate: '2027-01-12',
          },
        },
        reviewPlan: { '2027-01-12': { ...study, mode: 'retry' } },
      }),
    );
  render(<App />);
  fireEvent.press(await screen.findByText('Concluir missão'));
  expect(await screen.findByText('Como foi o desafio?')).toBeVisible();
  expect(screen.getByText('Pular avaliação')).toBeVisible();
  expect(screen.getByText('Salvar avaliação')).toBeDisabled();
  fireEvent.press(screen.getByRole('radio', { name: 'Fácil' }));
  fireEvent.press(screen.getByRole('radio', { name: 'Só com ajuda' }));
  fireEvent.press(screen.getByText('Salvar avaliação'));
  expect(
    await screen.findByText(/Revisão sugerida para 12\/01\/2027/),
  ).toBeVisible();
  expect(request).toHaveBeenLastCalledWith(
    expect.stringContaining('/api/days/2027-01-09/review'),
    expect.objectContaining({
      method: 'PUT',
      body: '{"difficulty":4,"result":"with_help"}',
    }),
  );
  fireEvent.press(screen.getByRole('button', { name: 'Abrir calendário' }));
  fireEvent.press(
    screen.getByLabelText('12/01/2027, estudo planejado, revisão sugerida'),
  );
  expect(
    screen.getByText('Revisão sugerida · Proporções da fruta'),
  ).toBeVisible();
});
