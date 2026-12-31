import React from 'react';
import { PracticeReview } from '../../components/molecules/PracticeReview';
import { InputTextarea } from 'primereact/inputtextarea';
import { LevelUps, RPGProgress } from '../../components/molecules/RPGProgress';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Message } from 'primereact/message';
import { Tag } from 'primereact/tag';
import { Sketch } from '../../components/atoms/Sketch';
import {
  type Day,
  type ReviewInput,
  useDuration,
  path,
  instructions,
  format,
  type PracticeChoice,
  currentMission,
  formatXP,
  nextStudyLabel,
} from '../../practice';

export function Mission({
  day,
  show,
  onComplete,
  choice,
  onCancel,
  onTalent,
  onChoose,
  onReview,
  disabled,
}: {
  day: Day;
  show: boolean;
  onComplete: (minutes?: number, mastery?: string) => void;
  disabled: boolean;
  choice?: PracticeChoice;
  onCancel: () => void;
  onChoose: (choice: PracticeChoice) => void;
  onReview: (review: ReviewInput) => void;
  onTalent?: (id: string) => void;
}) {
  const duration = useDuration();
  const [result, setResult] = React.useState('');
  const mission = currentMission(day, choice);
  const { title } = mission;
  const mastery = result.trim() || undefined;
  const needsDuration = !!mastery && duration.minutes === undefined;
  const xp = day.done
    ? day.reward
    : duration.invalid
    ? 0
    : ((duration.minutes ?? 0) * 60) / 36;
  const xpLabel =
    day.done || xp > 0 ? `+${formatXP(xp)} XP` : '100 XP por hora';
  const cylinders = title === path[2];
  const reviewPanel = (
    <PracticeReview
      day={day}
      choice={choice}
      disabled={disabled}
      onChoose={onChoose}
      onReview={onReview}
    />
  );
  return (
    <Card className="mission">
      <div className="row">
        <h3>Missão do dia</h3>
        <span>
          <i className="pi pi-calendar" /> {format(day.date)}
        </span>
      </div>
      {!title ? (
        <>
          <h2>Sem estudo planejado para hoje</h2>
          <p>{nextStudyLabel(day)}</p>
        </>
      ) : (
        <>
          {cylinders && <h2>{path[1]}</h2>}
          {cylinders && show && <Sketch />}
          <div className="row">
            <h3>
              {cylinders
                ? 'Desenho · 10 páginas'
                : mission.plannedMinutes
                ? `Desenho · ${mission.plannedMinutes} min`
                : day.done
                ? 'Treino registrado'
                : 'Prática livre'}
            </h3>
            <Tag icon="pi pi-bolt" value={xpLabel} />
          </div>
          <h2>{title}</h2>
          {cylinders && <p>{instructions}</p>}
          {mission.instructions && <p>{mission.instructions}</p>}
          <RPGProgress rank={mission.rank} label="Missão" />
          {choice && (
            <Button text label="Voltar ao cronograma" onClick={onCancel} />
          )}
          {day.done ? (
            <>
              <Message severity="success" text="Missão concluída." />
              <LevelUps entries={day.rpg.levelUps} onTalent={onTalent} />
              {day.schedule && <p>{nextStudyLabel(day)}</p>}
            </>
          ) : (
            <>
              {reviewPanel}
              <label className="row">
                Tempo de prática (minutos)
                <InputText
                  inputMode="numeric"
                  size={9}
                  placeholder="Opcional"
                  value={duration.value}
                  onChange={e => duration.setValue(e.target.value)}
                  invalid={duration.invalid}
                  disabled={disabled}
                />
              </label>
              {duration.invalid && (
                <small role="alert">
                  Informe de 1 a 1440 minutos inteiros.
                </small>
              )}
              {mission.criterion && (
                <label>
                  <strong>Desafio de Maestria (opcional)</strong>
                  <p>{mission.criterion}</p>
                  <InputTextarea
                    aria-label="Resultado do Desafio de Maestria"
                    placeholder="Registre o que observou"
                    maxLength={240}
                    rows={3}
                    value={result}
                    disabled={disabled}
                    onChange={e => setResult(e.target.value)}
                  />
                </label>
              )}
              {needsDuration && (
                <small>Informe a duração para registrar o desafio.</small>
              )}
              <Button
                label="Concluir missão"
                icon="pi pi-check"
                disabled={disabled || duration.invalid || needsDuration}
                onClick={() => onComplete(duration.minutes, mastery)}
              />
            </>
          )}
          {day.done && reviewPanel}
        </>
      )}
    </Card>
  );
}
