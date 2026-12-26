import { useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
export const sections = [
  'Hoje',
  'Fluxograma',
  'Calendário',
  'Perfil',
  'Configurações',
] as const;
export type Section = (typeof sections)[number];
export const path = ['Desenho', 'Estudo de forma', 'Cilindros em perspectiva'];
export const instructions =
  'Desenhe cilindros em diferentes inclinações. Trace o eixo central e alinhe as elipses das duas extremidades.';
export const format = (date: string) => date.split('-').reverse().join('/');
export type Day = {
  history: string[];
  minutes: number;
  skillSeconds: Record<string, number>;
  date: string;
  done: boolean;
  reward: number;
  xp: number;
};
export const base =
  String(Platform.OS) === 'web' ? '' : 'http://127.0.0.1:8787';

export function usePractice() {
  const [day, setDay] = useState<Day>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  async function load(date?: string, minutes?: number) {
    setBusy(true);
    setError(false);
    try {
      const response = date
        ? await fetch(base + '/api/days/' + date, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:
              minutes === undefined ? undefined : JSON.stringify({ minutes }),
          })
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

export function calendarReward(day: Day, date?: string) {
  const earned = !!date && day.history.includes(date);
  return { earned, label: `${earned ? '' : '+'}${day.reward} XP` };
}

export function useDuration() {
  const [value, setValue] = useState('');
  const minutes = value.trim() ? Number(value) : undefined;
  const invalid =
    minutes !== undefined &&
    (!/^\d+$/.test(value.trim()) || minutes < 1 || minutes > 1440);
  return { value, setValue, minutes, invalid };
}

export function formatCredit(seconds: number) {
  const total = Math.round(seconds);
  const min = Math.floor(total / 60);
  const sec = total % 60;
  if (!min) return total === 0 && seconds > 0 ? '< 1 s' : sec + ' s';
  return min + ' min' + (sec ? ' ' + sec + ' s' : '');
}
