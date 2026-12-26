import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import App from '../App';

const today = { date: '2026-12-25', xp: 0, done: false, reward: 100 };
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
