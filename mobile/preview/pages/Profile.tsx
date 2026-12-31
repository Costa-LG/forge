import React from 'react';
import { Avatar } from 'primereact/avatar';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';
import { Tag } from 'primereact/tag';
import { type Day, format } from '../../practice';
import { RPGProgress } from '../../components/molecules/RPGProgress';
import { Talents } from '../../components/organisms/Talents';

export function Profile({ day }: { day: Day }) {
  return (
    <Card>
      <Avatar icon="pi pi-user" size="large" shape="circle" />
      <h2>Personagem</h2>
      <RPGProgress rank={day.rpg.character} />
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
      <div className="row">
        Sequência atual{' '}
        <span>
          {day.streak} {day.streak === 1 ? 'dia' : 'dias'}
        </span>
      </div>
      <div className="row">
        Tempo de prática <strong>{day.minutes} min</strong>
      </div>
      <Divider />
      <h3>Talentos · Habilidades</h3>
      <Talents rpg={day.rpg} />
    </Card>
  );
}
