import React from 'react';
import { Text } from 'react-native';
import { Card } from '../atoms/Card';
import { type Day, format } from '../../practice';
import { RPGProgress } from '../molecules/RPGProgress';
import { Talents } from '../organisms/Talents';
import { shared } from '../styles';

export function Profile({ day }: { day: Day }) {
  return (
    <Card>
      <Text style={shared.label}>PERFIL PESSOAL</Text>
      <Text style={shared.heading}>Personagem</Text>
      <RPGProgress rank={day.rpg.character} />
      <Text style={shared.body}>Dias de treino · {day.history.length}</Text>
      <Text style={shared.body}>
        Sequência atual · {day.streak} {day.streak === 1 ? 'dia' : 'dias'}
      </Text>
      <Text style={shared.label}>ÚLTIMO TREINO</Text>
      <Text style={shared.body}>
        {day.history.length
          ? format(day.history[day.history.length - 1])
          : 'Nenhum treino registrado'}
      </Text>
      <Text style={shared.body}>Tempo de prática · {day.minutes} min</Text>
      <Text style={shared.label}>TALENTOS · HABILIDADES</Text>
      <Talents rpg={day.rpg} />
    </Card>
  );
}
