import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function Calendar({
  today,
  history,
}: {
  today: string;
  history: string[];
}) {
  const [offset, setOffset] = useState(0);
  const [year, month] = today.split('-').map(Number);
  const first = new Date(year, month - 1 + offset, 1);
  const prefix =
    first.getFullYear() + '-' + String(first.getMonth() + 1).padStart(2, '0');
  const count = new Date(year, month + offset, 0).getDate();
  const completed = new Set(history.filter(date => date.startsWith(prefix)));
  const label = first.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });
  return (
    <View style={s.calendar}>
      <View style={s.row}>
        <Pressable
          accessibilityLabel="Mês anterior"
          accessibilityRole="button"
          onPress={() => setOffset(offset - 1)}
        >
          <Text style={s.arrow}>‹</Text>
        </Pressable>
        <Text style={s.title}>{label[0].toUpperCase() + label.slice(1)}</Text>
        <Pressable
          accessibilityLabel="Próximo mês"
          accessibilityRole="button"
          onPress={() => setOffset(offset + 1)}
        >
          <Text style={s.arrow}>›</Text>
        </Pressable>
      </View>
      <View style={s.row}>
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((name, i) => (
          <Text key={i} style={s.week}>
            {name}
          </Text>
        ))}
        {Array.from({ length: first.getDay() + count }, (_, i) => {
          const n = i - first.getDay() + 1;
          const date = prefix + '-' + String(n).padStart(2, '0');
          const done = completed.has(date);
          return (
            <View key={i} style={s.cell}>
              {n > 0 && (
                <Text
                  accessibilityLabel={
                    date.split('-').reverse().join('/') +
                    (done ? ', treino concluído' : '')
                  }
                  style={[s.day, date === today && s.today, done && s.done]}
                >
                  {n}
                </Text>
              )}
            </View>
          );
        })}
      </View>
      <Text style={s.note}>
        ● {completed.size}{' '}
        {completed.size === 1 ? 'dia de treino' : 'dias de treino'} no mês
      </Text>
    </View>
  );
}
const s = StyleSheet.create({
  calendar: { gap: 16 },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrow: {
    fontSize: 27,
    width: 36,
    lineHeight: 40,
    textAlign: 'center',
    color: '#ad3a16',
  },
  title: { fontWeight: '700', fontSize: 17, color: '#192d33' },
  week: {
    width: '14.2857%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: '#637274',
    marginBottom: 8,
  },
  cell: { width: '14.2857%', alignItems: 'center', paddingVertical: 4 },
  day: {
    textAlign: 'center',
    width: 32,
    lineHeight: 30,
    color: '#192d33',
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 16,
  },
  today: { borderColor: '#bb461e', fontWeight: '800' },
  done: { backgroundColor: '#ad3a16', color: 'white' },
  note: { fontWeight: '600', color: '#ad3a16' },
});
