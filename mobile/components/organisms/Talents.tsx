import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { type RPG } from '../../practice';
import { MasteryNote, RPGProgress } from '../molecules/RPGProgress';

export function Talents({ rpg }: { rpg: RPG }) {
  const talents = Object.entries(rpg.talents).sort(
    ([, a], [, b]) => b.xp - a.xp || a.name.localeCompare(b.name, 'pt-BR'),
  );
  return (
    <View style={s.list}>
      {talents.map(([id, talent]) => (
        <View key={id} style={s.item}>
          <Text style={s.name}>{talent.name}</Text>
          <RPGProgress rank={talent} />
          <MasteryNote evidence={rpg.mastery[id]} />
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  list: { gap: 16 },
  item: { gap: 6 },
  name: { color: '#192d33', fontSize: 17, fontWeight: '600' },
});
