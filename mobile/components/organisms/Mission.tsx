import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { ActionButton } from '../atoms/ActionButton';
import { Sketch } from '../atoms/Sketch';
import { type Day, format, path, instructions } from '../../practice';
import { shared, rust } from '../styles';

export function Mission({
  day,
  illustration,
  onComplete,
}: {
  day: Day;
  illustration: boolean;
  onComplete?: () => void;
}) {
  return (
    <>
      <View style={shared.row}>
        <Text style={shared.label}>MISSÃO DO DIA</Text>
        <Text style={shared.label}>{format(day.date)}</Text>
      </View>
      <Text style={shared.heading}>{path[1]}</Text>
      {illustration && <Sketch />}
      <View style={shared.row}>
        <Text style={shared.label}>DESENHO · 10 PÁGINAS</Text>
        <Text style={s.reward}>+{day.reward} XP</Text>
      </View>
      <Text style={shared.heading}>{path[2]}</Text>
      <Text style={shared.body}>{instructions}</Text>
      {day.done ? (
        <View style={s.success}>
          <Text style={s.confirmed}>✓ Missão concluída</Text>
          <Text style={shared.body}>Treino registrado. Volte amanhã!</Text>
        </View>
      ) : (
        onComplete && (
          <ActionButton
            label="Concluir missão"
            dimOnPress
            onPress={onComplete}
          />
        )
      )}
    </>
  );
}

const s = StyleSheet.create({
  reward: { color: rust, fontWeight: '800', fontSize: 15 },
  success: {
    backgroundColor: '#deefe4',
    padding: 17,
    borderRadius: 16,
    gap: 4,
  },
  confirmed: { color: '#165b43', fontWeight: '700', fontSize: 19 },
});
