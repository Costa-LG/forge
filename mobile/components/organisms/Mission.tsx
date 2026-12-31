import React from 'react';
import { Text, View, StyleSheet, TextInput } from 'react-native';
import { ActionButton } from '../atoms/ActionButton';
import { Sketch } from '../atoms/Sketch';
import {
  type Day,
  useDuration,
  format,
  path,
  instructions,
  exerciseTitleForDate,
  nextStudyLabel,
} from '../../practice';
import { shared, rust } from '../styles';

export function Mission({
  day,
  illustration,
  onComplete,
}: {
  day: Day;
  illustration: boolean;
  onComplete?: (minutes?: number) => void;
}) {
  const duration = useDuration();
  const title = exerciseTitleForDate(day, day.date);
  const study = day.schedule?.[day.date];
  const cylinders = title === path[2];
  return (
    <>
      <View style={shared.row}>
        <Text style={shared.label}>MISSÃO DO DIA</Text>
        <Text style={shared.label}>{format(day.date)}</Text>
      </View>
      {!title ? (
        <>
          <Text style={shared.heading}>Sem estudo planejado para hoje</Text>
          <Text style={shared.body}>{nextStudyLabel(day)}</Text>
        </>
      ) : (
        <>
          {cylinders && <Text style={shared.heading}>{path[1]}</Text>}
          {cylinders && illustration && <Sketch />}
          <View style={shared.row}>
            <Text style={shared.label}>
              {cylinders
                ? 'DESENHO · 10 PÁGINAS'
                : study?.title === title
                ? `DESENHO · ${study.minutes} MIN`
                : 'TREINO REGISTRADO'}
            </Text>
            <Text style={s.reward}>+{day.reward} XP</Text>
          </View>
          <Text style={shared.heading}>{title}</Text>
          {cylinders && <Text style={shared.body}>{instructions}</Text>}
          {study && study.title === title && (
            <Text style={shared.body}>{study.instructions}</Text>
          )}
          {day.done ? (
            <View style={s.success}>
              <Text style={s.confirmed}>✓ Missão concluída</Text>
              <Text style={shared.body}>
                {day.schedule ? nextStudyLabel(day) : 'Treino registrado.'}
              </Text>
            </View>
          ) : (
            <>
              <View style={shared.row}>
                <Text style={shared.body}>Tempo de prática (minutos)</Text>
                <TextInput
                  accessibilityLabel="Tempo de prática (minutos)"
                  keyboardType="number-pad"
                  placeholder="Opcional"
                  style={[shared.body, s.input]}
                  value={duration.value}
                  editable={!!onComplete}
                  onChangeText={duration.setValue}
                />
              </View>
              {duration.invalid && (
                <Text accessibilityRole="alert" style={s.reward}>
                  Informe de 1 a 1440 minutos inteiros.
                </Text>
              )}
              {onComplete && (
                <ActionButton
                  label="Concluir missão"
                  dimOnPress
                  disabled={duration.invalid}
                  onPress={() => onComplete(duration.minutes)}
                />
              )}
            </>
          )}
        </>
      )}
    </>
  );
}

const s = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#879799',
    borderRadius: 8,
    padding: 10,
    minWidth: 108,
  },
  reward: { color: rust, fontWeight: '800', fontSize: 15 },
  success: {
    backgroundColor: '#deefe4',
    padding: 17,
    borderRadius: 16,
    gap: 4,
  },
  confirmed: { color: '#165b43', fontWeight: '700', fontSize: 19 },
});
