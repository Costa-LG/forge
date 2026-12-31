import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  type MasteryEvidence,
  type Rank,
  type RPG,
  format,
  formatCredit,
  formatXP,
} from '../../practice';
import { shared } from '../styles';

export function RPGProgress({
  rank,
  label,
}: {
  rank: Rank | undefined;
  label?: string;
}) {
  if (!rank) return null;
  return (
    <View style={s.details}>
      {label && <Text style={shared.label}>{label}</Text>}
      <Text style={s.summary}>
        {rank.title} · Nível {rank.level} · {formatXP(rank.xp)} XP
      </Text>
      <View
        style={s.track}
        accessibilityRole="progressbar"
        accessibilityLabel={label ?? rank.name}
        accessibilityValue={{
          min: 0,
          max: 100,
          now: Math.floor(rank.fraction * 100),
        }}
      >
        <View style={[s.fill, { width: `${rank.fraction * 100}%` }]} />
      </View>
      <Text style={shared.body}>
        {rank.remaining > 0
          ? `Nível ${rank.level + 1} em ${formatCredit(rank.remaining)}`
          : 'Nível máximo'}
      </Text>
    </View>
  );
}

export function LevelUps({ entries }: { entries: RPG['levelUps'] }) {
  if (!entries.length) return null;
  return (
    <View accessibilityLiveRegion="polite" style={s.details}>
      <Text style={shared.label}>Subiu de nível</Text>
      {entries.map(({ id, kind, name, level, title }) => (
        <Text key={kind + ':' + id} style={s.summary}>
          {kind === 'Personagem' ? kind : kind + ' · ' + name} · {title} · Nível{' '}
          {level}
        </Text>
      ))}
    </View>
  );
}

export function MasteryNote({
  evidence,
}: {
  evidence: MasteryEvidence | undefined;
}) {
  if (!evidence) return null;
  return (
    <View style={s.details}>
      <Text style={shared.label}>Desafio de Maestria · Autodeclaração</Text>
      <Text style={shared.body}>
        {format(evidence.date)} · {evidence.mission}
      </Text>
      <Text style={shared.body}>{evidence.criterion}</Text>
      <Text style={shared.body}>{evidence.result}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  details: { gap: 4 },
  summary: { color: '#274c42', fontWeight: '700' },
  track: {
    height: 6,
    borderRadius: 4,
    backgroundColor: '#dce8e3',
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: '#267654' },
});
