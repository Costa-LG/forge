import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatXP, type Rank } from '../../practice';
import { palette, shared } from '../styles';
import { selectionProps } from '../selectionProps';

export function Talents({
  entries,
  compact,
  selected,
  onSelect,
}: {
  entries: [string, Rank][];
  compact?: boolean;
  selected?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <View style={[s.list, compact && s.strip]}>
      {entries.map(([id, talent]) => (
        <Pressable
          key={id}
          accessibilityRole="button"
          accessibilityLabel={'Talento ' + talent.name}
          {...selectionProps(selected === id)}
          onPress={() => onSelect(id)}
          style={({ pressed }) => [
            s.item,
            compact && s.tile,
            selected === id && s.selected,
            pressed && shared.pressed,
          ]}
        >
          <Text style={s.mark} aria-hidden>
            {selected === id ? '◆' : '◇'}
          </Text>
          <View style={s.info}>
            <Text style={s.name}>{talent.name}</Text>
            <Text style={s.rank}>
              Nível {talent.level} · {formatXP(talent.xp)} XP
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  list: { gap: 5 },
  strip: { flexDirection: 'row', paddingBottom: 6 },
  tile: {
    width: 168,
    alignItems: 'flex-start',
    backgroundColor: palette.paperInset,
    borderColor: palette.paperInset,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    padding: 9,
    gap: 9,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selected: { backgroundColor: palette.paperInset, borderColor: palette.edge },
  info: { flex: 1, gap: 2 },
  mark: { color: palette.rust, fontSize: 15 },
  name: { color: palette.ink, fontSize: 15, fontWeight: '600' },
  rank: { color: palette.muted, fontSize: 12 },
});
