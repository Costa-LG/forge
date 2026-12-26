import React from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Message } from 'primereact/message';
import { Tag } from 'primereact/tag';
import { Sketch } from '../../components/atoms/Sketch';
import { type Day, path, instructions, format } from '../../practice';

export function Mission({
  day,
  show,
  onComplete,
  disabled,
}: {
  day: Day;
  show: boolean;
  onComplete: () => void;
  disabled: boolean;
}) {
  return (
    <Card className="mission">
      <div className="row">
        <h3>Missão do dia</h3>
        <span>
          <i className="pi pi-calendar" /> {format(day.date)}
        </span>
      </div>
      <h2>{path[1]}</h2>
      {show && <Sketch />}
      <div className="row">
        <h3>Desenho · 10 páginas</h3>
        <Tag icon="pi pi-bolt" value={'+' + day.reward + ' XP'} />
      </div>
      <h2>{path[2]}</h2>
      <p>{instructions}</p>
      {day.done ? (
        <Message severity="success" text="Missão concluída. Volte amanhã!" />
      ) : (
        <Button
          label="Concluir missão"
          icon="pi pi-check"
          disabled={disabled}
          onClick={onComplete}
        />
      )}
    </Card>
  );
}
