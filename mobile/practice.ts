import { useCallback, useEffect, useState } from 'react';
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
export const drawingStudyTime = '19h';
export type Rank = {
  name: string;
  level: number;
  title: string;
  xp: number;
  remaining: number;
  fraction: number;
};
export type MasteryEvidence = {
  date: string;
  mission: string;
  criterion: string;
  result: string;
};
export type ConstellationBranch = { id: string; level: number; xp: number };
export type RPG = {
  atlas?: {
    talents: Record<string, ConstellationBranch[]>;
    trails: Record<
      string,
      { topicId: string; branches: ConstellationBranch[] }
    >;
    classes: Record<string, string[]>;
  };
  character: Rank;
  classes: Record<string, Rank>;
  grades: Record<string, Rank>;
  trails: Record<string, Rank>;
  missions: Record<string, Rank>;
  talents: Record<string, Rank>;
  mastery: Record<string, MasteryEvidence | undefined>;
  levelUps: {
    id: string;
    kind: string;
    name: string;
    level: number;
    title: string;
  }[];
};
export type PracticeChoice = {
  id: string;
  title: string;
  instructions: string | null;
  criterion?: string | null;
};
type PlannedStudy = PracticeChoice & { minutes: number };
export const difficulties = [
  'Muito difícil',
  'Difícil',
  'Na medida',
  'Fácil',
  'Muito fácil',
];
export const reviewResults = {
  without_help: 'Sim, sem ajuda',
  with_help: 'Só com ajuda',
  not_yet: 'Ainda não',
};
type ReviewResult = keyof typeof reviewResults;
type ReviewAnswers = { difficulty: number; result: ReviewResult };
export type ReviewInput = ReviewAnswers | { skip: true };
type SuggestedReview = PlannedStudy & { mode: 'retry' | 'vary' };

function reviewInstructions(review: SuggestedReview) {
  const focus =
    review.mode === 'retry'
      ? 'Refaça o trecho que deu mais trabalho antes de olhar o estudo anterior. Depois confira e corrija.'
      : 'Aplique o mesmo critério a outro objeto, ângulo ou motivo. Confira o resultado antes de olhar o estudo anterior.';
  return (
    focus +
    '\n\nUse o exercício original para identificar o que conferir. ' +
    review.instructions
  );
}

export function reviewSummary(review: ReviewAnswers) {
  return `Avaliação · ${difficulties[review.difficulty - 1]} · ${
    reviewResults[review.result]
  }`;
}

export type Day = {
  reviewPending?: boolean;
  reviews?: Record<string, (ReviewAnswers & { nextDate?: string }) | undefined>;
  reviewPlan?: Record<string, SuggestedReview | undefined>;
  history: string[];
  historyTitles?: Record<string, string>;
  historyXP: Record<string, number>;
  schedule?: Record<string, PlannedStudy | undefined>;
  todayMission?: string;
  streak: number;
  rpg: RPG;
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
  const [selected, setSelected] = useState<{
    date: string;
    mission: PracticeChoice;
  }>();
  const choice =
    !day?.done && selected?.date === day?.date ? selected?.mission : undefined;
  function choose(mission?: PracticeChoice) {
    setSelected(day && mission ? { date: day.date, mission } : undefined);
  }
  function load(
    date?: string,
    minutes?: number,
    masteryResult?: string,
    exerciseId?: string,
  ) {
    return request(
      date ? '/api/days/' + date : '/api/today',
      date
        ? {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:
              minutes === undefined && !exerciseId
                ? undefined
                : JSON.stringify({ minutes, exerciseId, masteryResult }),
          }
        : undefined,
    );
  }
  function saveReview(date: string, review: ReviewInput) {
    return request('/api/days/' + date + '/review', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(review),
    });
  }
  const request = useCallback(
    async (pathname: string, options?: RequestInit) => {
      setBusy(true);
      setError(false);
      try {
        const response = options
          ? await fetch(base + pathname, options)
          : await fetch(base + pathname);
        if (!response.ok) {
          throw new Error();
        }
        setDay(await response.json());
      } catch {
        setError(true);
      } finally {
        setBusy(false);
      }
    },
    [],
  );
  useEffect(() => {
    request('/api/today');
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') {
        request('/api/today');
      }
    });
    return () => listener.remove();
  }, [request]);
  return { day, busy, error, load, saveReview, choose, choice };
}

export function calendarReward(day: Day, date?: string) {
  const xp = date ? day.historyXP[date] : undefined;
  return xp === undefined ? undefined : formatXP(xp) + ' XP';
}

export function formatXP(xp: number) {
  return (Math.floor(xp * 100) / 100).toLocaleString('pt-BR', {
    maximumFractionDigits: 2,
  });
}

export function currentMission(day: Day, choice?: PracticeChoice) {
  const study = day.schedule?.[day.date];
  const review = day.reviewPlan?.[day.date];
  const chosenReview = review && review.id === (choice?.id ?? day.todayMission);
  const known = chosenReview ? review : choice ?? study;
  const title = choice?.title ?? exerciseTitleForDate(day, day.date);
  const id = day.todayMission ?? known?.id;
  return {
    title,
    instructions: chosenReview
      ? reviewInstructions(review)
      : known?.title === title
      ? known?.instructions
      : undefined,
    criterion: known?.title === title ? known?.criterion : undefined,
    plannedMinutes: chosenReview
      ? review.minutes
      : !choice && study?.title === title
      ? study?.minutes
      : undefined,
    rank: id ? day.rpg.missions[id] : undefined,
  };
}

export function exerciseTitleForDate(day: Day, date: string) {
  return (
    day.historyTitles?.[date] ??
    day.schedule?.[date]?.title ??
    (!day.schedule && (date === day.date || day.history.includes(date))
      ? path[2]
      : undefined)
  );
}

export function nextStudyLabel(day: Day) {
  const date = Object.keys(day.schedule ?? {})
    .sort()
    .find(candidate => candidate > day.date);
  const study = date ? day.schedule?.[date] : undefined;
  if (date && study)
    return `Próximo estudo em ${format(date)}, às ${drawingStudyTime} · ${
      study.title
    }`;
  return 'Fim do cronograma de desenho.';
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
  const hours = Math.floor(min / 60);
  const parts = [
    hours ? hours + ' h' : '',
    min % 60 ? (min % 60) + ' min' : '',
    sec ? sec + ' s' : '',
  ].filter(Boolean);
  return parts.join(' ') || (seconds > 0 ? '< 1 s' : '0 s');
}
