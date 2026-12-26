import React from 'react';
import { Text } from 'react-native';
import { Card } from '../atoms/Card';
import { type Day, format, formatCredit } from '../../practice';
import { shared } from '../styles';

export function Profile({ day }: { day: Day }) {
  return (
    <Card>
      <Text style={shared.label}>PERFIL PESSOAL</Text>
      <Text style={shared.heading}>Desenho</Text>
      <Text style={shared.body}>Dias de treino · {day.history.length}</Text>
      <Text style={shared.label}>ÚLTIMO TREINO</Text>
      <Text style={shared.body}>
        {day.history.length
          ? format(day.history[day.history.length - 1])
          : 'Nenhum treino registrado'}
      </Text>
      {day.minutes > 0 && (
        <>
          <Text style={shared.body}>Tempo de prática · {day.minutes} min</Text>
          <Text style={shared.label}>CRÉDITO POR HABILIDADE</Text>
          {Object.entries(day.skillSeconds).map(([skill, seconds]) => (
            <Text key={skill} style={shared.body}>
              {skill} · {formatCredit(seconds)}
            </Text>
          ))}
        </>
      )}
    </Card>
  );
}
