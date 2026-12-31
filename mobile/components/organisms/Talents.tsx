import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatXP, type ConstellationBranch, type Rank } from '../../practice';
import { mono, palette, shared } from '../styles';
import { StarChart } from '../molecules/Constellation';

export type AtlasEntry = {
  id: string;
  rank: Rank;
  kind: 'Talento' | 'Trilha';
  branches: ConstellationBranch[];
};

export function Talents({
  entries,
  onSelect,
}: {
  entries: AtlasEntry[];
  onSelect: (entry: AtlasEntry) => void;
}) {
  return (
    <View style={s.grid}>
      {entries.map(entry => (
        <Pressable
          key={entry.id}
          accessibilityRole="button"
          accessibilityLabel={entry.kind + ' ' + entry.rank.name}
          accessibilityHint={
            'Nível ' + entry.rank.level + ', ' + formatXP(entry.rank.xp) + ' XP'
          }
          onPress={() => onSelect(entry)}
          style={({ pressed }) => [s.tile, pressed && shared.pressed]}
        >
          <StarChart
            id={entry.id}
            level={entry.rank.level}
            branches={entry.branches}
            compact
          />
          <View style={s.caption}>
            <Text style={s.name}>{entry.rank.name}</Text>
            <Text style={s.level}>
              NÍVEL {entry.rank.level} · {formatXP(entry.rank.xp)} XP
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: {
    flexGrow: 1,
    flexBasis: 138,
    maxWidth: 238,
    borderWidth: 1,
    borderColor: palette.nightEdge,
    backgroundColor: palette.canvas,
  },
  caption: {
    padding: 10,
    gap: 5,
    borderTopWidth: 1,
    borderColor: palette.nightEdge,
    flex: 1,
  },
  name: { color: palette.ink, fontWeight: '700', fontSize: 15 },
  level: { color: palette.gold, fontFamily: mono, fontSize: 10.5 },
});
