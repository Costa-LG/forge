import { useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
export const sections = [
  'Hoje',
  'Fluxograma',
  'Calendário',
  'Perfil',
  'Configurações',
];
export const path = ['Desenho', 'Estudo de forma', 'Cilindros em perspectiva'];
export const instructions =
  'Desenhe cilindros em diferentes inclinações. Trace o eixo central e alinhe as elipses das duas extremidades.';
export const format = (date: string) => date.split('-').reverse().join('/');
export type Day = {
  history: string[];
  date: string;
  done: boolean;
  reward: number;
  xp: number;
};
const base = String(Platform.OS) === 'web' ? '' : 'http://127.0.0.1:8787';

export function usePractice() {
  const [day, setDay] = useState<Day>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  async function load(date?: string) {
    setBusy(true);
    setError(false);
    try {
      const response = date
        ? await fetch(base + '/api/days/' + date, { method: 'PUT' })
        : await fetch(base + '/api/today');
      if (!response.ok) {
        throw new Error();
      }
      setDay(await response.json());
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    load();
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') {
        load();
      }
    });
    return () => listener.remove();
  }, []);
  return { day, busy, error, load };
}

export function trainingSummary(day: Day, date: string) {
  if (day.history.includes(date)) {
    return `Treino concluído · +${day.reward} XP`;
  }
  return date < day.date
    ? 'Sem treino registrado · 0 XP'
    : `Treino previsto · +${day.reward} XP possíveis`;
}
