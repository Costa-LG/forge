import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import App from '../App';
import { type Day } from '../practice';

const today: Day = {
  date: '2026-12-25',
  xp: 0,
  minutes: 0,
  skillSeconds: {},
  done: false,
  reward: 100,
  history: [],
};
const testSchedule = {
  '2027-01-04': {
    title: 'Observação e contorno',
    minutes: 60,
    instructions: 'Desenhe uma fruta.',
  },
  '2027-02-04': {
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
    reply({ ...today, xp: 100, history: ['2026-12-11'] }),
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
    reply({ ...today, history: ['2026-12-11'], xp: 100 }),
  );
  render(<App />);
  await screen.findByText('Concluir missão');
  const menu = screen.queryByLabelText('Abrir menu');
  if (menu) fireEvent.press(menu);
  fireEvent.press(screen.getByText('Calendário'));
  fireEvent.press(screen.getByLabelText('11/12/2026, treino concluído'));
  expect(screen.queryByText('11/12/2026')).toBeNull();
  expect(screen.getByText('✓ 100 XP')).toHaveStyle({ color: '#167348' });
  fireEvent.press(screen.getByText('Fechar'));
  const missed = screen.getByLabelText('24/12/2026');
  expect(missed).toBeDisabled();
  fireEvent.press(missed);
  expect(screen.queryByText('Fechar')).toBeNull();
  fireEvent.press(screen.getByLabelText('25/12/2026, hoje'));
  expect(screen.getByText('+100 XP')).toBeVisible();
  fireEvent.press(
    screen.getByRole('link', { name: 'Cilindros em perspectiva' }),
  );
  expect(screen.getByText('Concluir missão')).toBeVisible();
  expect(request).toHaveBeenCalledTimes(1);
});

it('em Hoje mostra o treino só no hover e abre o calendário pelo ícone', async () => {
  request.mockResolvedValueOnce(reply({ ...today, history: ['2026-12-11'] }));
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
  expect(screen.getByText('✓ 100 XP')).toBeVisible();
  expect(screen.getAllByText('Cilindros em perspectiva')).toHaveLength(2);
  fireEvent(date, 'pointerLeave');
  expect(screen.queryByText('✓ 100 XP')).toBeNull();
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
      skillSeconds: { 'Coordenação motora': 400 },
    }),
  );
  render(<App />);
  const input = await screen.findByLabelText('Tempo de prática (minutos)');
  fireEvent.changeText(input, '0');
  fireEvent.press(screen.getByText('Concluir missão'));
  expect(request).toHaveBeenCalledTimes(1);
  fireEvent.changeText(input, '60');
  fireEvent.press(screen.getByText('Concluir missão'));
  await screen.findByText('100 XP');
  expect(request).toHaveBeenLastCalledWith(
    expect.stringContaining('/api/days/'),
    expect.objectContaining({ body: JSON.stringify({ minutes: 60 }) }),
  );
  const menu = screen.queryByLabelText('Abrir menu');
  if (menu) fireEvent.press(menu);
  fireEvent.press(screen.getByText('Perfil'));
  expect(screen.getByText(/60 min/)).toBeVisible();
  expect(screen.getByText(/Coordenação motora/)).toBeVisible();
  expect(screen.getByText(/6 min 40 s/)).toBeVisible();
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
