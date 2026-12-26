import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Flow } from '../components/pages/Flow';

it('expõe os tópicos e seus ramos antes de abrir os detalhes da prática', async () => {
  const subject = {
    id: 'volume',
    name: 'Volume',
    available: 1,
    complete: 0,
    origins: [],
    requires: [],
    skills: [{ name: 'Massas tonais' }],
    activities: [],
    description: 'Compare as áreas de luz no modelo.',
  };
  globalThis.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      {
        id: 'forge',
        kind: 'forge',
        topic: 'Desenho',
        name: 'Trilha de desenho',
        subjects: [subject],
      },
    ],
  });
  render(<Flow onOpen={jest.fn()} />);
  await screen.findByText('Trilha de desenho');
  expect(screen.getByText('Massas tonais')).toBeVisible();
  expect(screen.queryByText(subject.description)).toBeNull();
  fireEvent.press(screen.getByRole('button', { name: /Volume/ }));
  expect(screen.getByText(subject.description)).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'Fechar' }));
  expect(screen.queryByText(subject.description)).toBeNull();
});
