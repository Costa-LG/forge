import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  type MasteryEvidence,
  type Rank,
  type RPG,
  format,
  formatCredit,
  formatXP,
} from '../../practice';
import { palette, shared } from '../styles';

export function RPGProgress({
  rank,
  label,
  dark,
}: {
  rank: Rank | undefined;
  label?: string;
  dark?: boolean;
}) {
  if (!rank) return null;
  return (
    <View style={s.details}>
      {label && <Text style={shared.label}>{label}</Text>}
      <Text style={[s.summary, dark && s.onDark]}>
        {rank.title} · Nível {rank.level} · {formatXP(rank.xp)} XP
      </Text>
      <View
        style={[s.track, dark && s.darkTrack]}
        accessibilityRole="progressbar"
        accessibilityLabel={label ?? rank.name}
        accessibilityValue={{
          min: 0,
          max: 100,
          now: Math.floor(rank.fraction * 100),
        }}
      >
        <View
          style={[
            s.fill,
            dark && s.darkFill,
            { width: `${rank.fraction * 100}%` },
          ]}
        />
      </View>
      <Text style={[shared.body, dark && s.onDark]}>
        {rank.remaining > 0
          ? `Nível ${rank.level + 1} em ${formatCredit(rank.remaining)}`
          : 'Nível máximo'}
      </Text>
    </View>
  );
}

export function LevelUps({
  entries,
  onTalent,
}: {
  entries: RPG['levelUps'];
  onTalent?: (id: string) => void;
}) {
  if (!entries.length) return null;
  return (
    <View accessibilityLiveRegion="polite" style={s.details}>
      <Text style={shared.label}>Subiu de nível</Text>
      {entries.map(({ id, kind, name, level, title }) => {
        const key = kind + ':' + id;
        const label =
          (kind === 'Personagem' ? kind : kind + ' · ' + name) +
          ' · ' +
          title +
          ' · Nível ' +
          level;
        return kind === 'Talento' && onTalent ? (
          <Pressable
            key={key}
            accessibilityRole="link"
            onPress={() => onTalent(id)}
            style={s.linkTarget}
          >
            <Text style={[s.summary, s.link]}>{label}</Text>
          </Pressable>
        ) : (
          <Text key={key} style={s.summary}>
            {label}
          </Text>
        );
      })}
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
  summary: { color: palette.forest, fontWeight: '700' },
  track: {
    height: 6,
    borderRadius: 4,
    backgroundColor: palette.paperInset,
    overflow: 'hidden',
  },
  onDark: { color: palette.ivory },
  darkTrack: { backgroundColor: palette.nightEdge },
  darkFill: { backgroundColor: palette.gold },
  linkTarget: { minHeight: 44, justifyContent: 'center' },
  link: { textDecorationLine: 'underline' },
  fill: { height: '100%', backgroundColor: palette.forest },
});
