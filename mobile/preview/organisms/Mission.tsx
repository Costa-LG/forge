import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Message } from 'primereact/message';
import { Tag } from 'primereact/tag';
import { Sketch } from '../../components/atoms/Sketch';
import {
  type Day,
  useDuration,
  path,
  instructions,
  format,
  exerciseTitleForDate,
  nextStudyLabel,
} from '../../practice';

export function Mission({
  day,
  show,
  onComplete,
  disabled,
}: {
  day: Day;
  show: boolean;
  onComplete: (minutes?: number) => void;
  disabled: boolean;
}) {
  const duration = useDuration();
  const title = exerciseTitleForDate(day, day.date);
  const study = day.schedule?.[day.date];
  const cylinders = title === path[2];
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
                : study?.title === title
                ? `Desenho · ${study.minutes} min`
                : 'Treino registrado'}
            </h3>
            <Tag icon="pi pi-bolt" value={'+' + day.reward + ' XP'} />
          </div>
          <h2>{title}</h2>
          {cylinders && <p>{instructions}</p>}
          {study && study.title === title && <p>{study.instructions}</p>}
          {day.done ? (
            <>
              <Message severity="success" text="Missão concluída." />
              {day.schedule && <p>{nextStudyLabel(day)}</p>}
            </>
          ) : (
            <>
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
              <Button
                label="Concluir missão"
                icon="pi pi-check"
                disabled={disabled || duration.invalid}
                onClick={() => onComplete(duration.minutes)}
              />
            </>
          )}
        </>
      )}
    </Card>
  );
}
