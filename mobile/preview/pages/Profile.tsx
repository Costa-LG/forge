import React from 'react';
import { Avatar } from 'primereact/avatar';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';
import { Tag } from 'primereact/tag';
import { type Day, format, formatCredit } from '../../practice';

export function Profile({ day }: { day: Day }) {
  return (
    <Card>
      <Avatar icon="pi pi-user" size="large" shape="circle" />
      <h2>Perfil pessoal</h2>
      <p>Desenho</p>
      <Divider />
      <div className="row">
        Dias de treino
        <Tag value={String(day.history.length)} />
      </div>
      <div className="row">
        Último treino
        <span>
          {day.history.length
            ? format(day.history[day.history.length - 1])
            : 'Nenhum treino registrado'}
        </span>
      </div>
      {day.minutes > 0 && (
        <>
          <div className="row">
            Tempo de prática <strong>{day.minutes} min</strong>
          </div>
          <Divider />
          <h3>Crédito por habilidade</h3>
          {Object.entries(day.skillSeconds).map(([skill, seconds]) => (
            <div className="row" key={skill}>
              {skill}
              <strong>{formatCredit(seconds)}</strong>
            </div>
          ))}
        </>
      )}
    </Card>
  );
}
