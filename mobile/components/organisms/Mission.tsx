import React from 'react';
import { PracticeReview } from '../molecules/PracticeReview';
import { Text, View, StyleSheet, TextInput } from 'react-native';
import { ActionButton } from '../atoms/ActionButton';
import { LevelUps, RPGProgress } from '../molecules/RPGProgress';
import { Sketch } from '../atoms/Sketch';
import {
  type Day,
  type ReviewInput,
  useDuration,
  format,
  path,
  instructions,
  type PracticeChoice,
  currentMission,
  formatXP,
  nextStudyLabel,
} from '../../practice';
import { palette, shared, rust } from '../styles';

export function Mission({
  day,
  illustration,
  onComplete,
  choice,
  onCancel,
  onTalent,
  onChoose,
  onReview,
}: {
  day: Day;
  illustration: boolean;
  onComplete?: (minutes?: number, mastery?: string) => void;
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
      disabled={!onComplete}
      onChoose={onChoose}
      onReview={onReview}
    />
  );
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
                : mission.plannedMinutes
                ? `DESENHO · ${mission.plannedMinutes} MIN`
                : day.done
                ? 'TREINO REGISTRADO'
                : 'PRÁTICA LIVRE'}
            </Text>
            <Text style={s.reward}>{xpLabel}</Text>
          </View>
          <Text style={shared.heading}>{title}</Text>
          {cylinders && <Text style={shared.body}>{instructions}</Text>}
          {mission.instructions && (
            <Text style={shared.body}>{mission.instructions}</Text>
          )}
          <RPGProgress rank={mission.rank} label="Missão" />
          {choice && (
            <ActionButton label="Voltar ao cronograma" onPress={onCancel} />
          )}

          {day.done ? (
            <View style={s.success}>
              <Text style={s.confirmed}>✓ Missão concluída</Text>
              <LevelUps entries={day.rpg.levelUps} onTalent={onTalent} />
              <Text style={shared.body}>
                {day.schedule ? nextStudyLabel(day) : 'Treino registrado.'}
              </Text>
            </View>
          ) : (
            <>
              {reviewPanel}
              <View style={shared.row}>
                <Text style={shared.body}>Tempo de prática (minutos)</Text>
                <TextInput
                  accessibilityLabel="Tempo de prática (minutos)"
                  placeholderTextColor={palette.dim}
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
              {mission.criterion && (
                <View style={s.challenge}>
                  <Text style={shared.label}>
                    Desafio de Maestria (opcional)
                  </Text>
                  <Text style={shared.body}>{mission.criterion}</Text>
                  <TextInput
                    accessibilityLabel="Resultado do Desafio de Maestria"
                    placeholderTextColor={palette.dim}
                    placeholder="Registre o que observou"
                    maxLength={240}
                    multiline
                    style={[shared.body, s.input]}
                    value={result}
                    editable={!!onComplete}
                    onChangeText={setResult}
                  />
                </View>
              )}
              {needsDuration && (
                <Text style={shared.body}>
                  Informe a duração para registrar o desafio.
                </Text>
              )}
              {onComplete && (
                <ActionButton
                  label="Concluir missão"
                  dimOnPress
                  disabled={duration.invalid || needsDuration}
                  onPress={() => onComplete(duration.minutes, mastery)}
                />
              )}
            </>
          )}
          {day.done && reviewPanel}
        </>
      )}
    </>
  );
}

const s = StyleSheet.create({
  challenge: { gap: 6 },
  input: {
    borderWidth: 1,
    borderColor: palette.edge,
    backgroundColor: palette.canvas,
    padding: 10,
    minWidth: 108,
  },
  reward: { color: rust, fontWeight: '800', fontSize: 15 },
  success: {
    backgroundColor: palette.paperInset,
    padding: 17,
    borderLeftColor: palette.forest,
    borderLeftWidth: 2,
    gap: 4,
  },
  confirmed: { color: palette.forest, fontWeight: '700', fontSize: 19 },
});
