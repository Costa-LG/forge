import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatXP, type ConstellationBranch, type Rank } from '../../practice';
import { mono, palette, serif, shared } from '../styles';
import { RPGProgress } from './RPGProgress';

const milestones = [1, 5, 10, 25, 50, 100, 150, 200];

type Point = { x: number; y: number };
type Branch = ConstellationBranch & { name: string };

function Line({ from, to, lit }: { from: Point; to: Point; lit: boolean }) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const width = Math.hypot(dx, dy);
  return (
    <View
      style={[
        s.line,
        lit && s.litLine,
        {
          width,
          left: (from.x + to.x - width) / 2,
          top: (from.y + to.y) / 2,
          transform: [{ rotate: Math.atan2(dy, dx) + 'rad' }],
        },
      ]}
    />
  );
}

export function StarChart({
  id,
  level,
  branches,
  compact = false,
  selected,
}: {
  id: string;
  level: number;
  branches: ConstellationBranch[];
  compact?: boolean;
  selected?: string;
}) {
  const [width, setWidth] = useState(0);
  const seed = Array.from(id).reduce(
    (value, char) => (value * 31 + char.charCodeAt(0)) % 65521,
    0,
  );
  const rows = compact ? branches.slice(0, 6) : branches;
  const height = compact ? 86 : Math.max(202, rows.length * 24 + 48);
  const root = { x: width * (0.44 + (seed % 11) / 100), y: height / 2 };
  const isolated = milestones.map((milestone, index) => ({
    x: width * (0.13 + index * 0.105),
    y: height * (0.52 + 0.27 * Math.sin(index * 0.82 + (seed % 19))),
    lit: level >= milestone,
  }));
  return (
    <View
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[s.sky, !compact && s.skyDetail, { height }]}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 && (
        <>
          <View style={[s.orbit, { left: root.x - 38, top: root.y - 38 }]} />
          {rows.length === 0
            ? isolated.map((point, index) => (
                <React.Fragment key={index}>
                  {index > 0 && (
                    <Line
                      from={isolated[index - 1]}
                      to={point}
                      lit={point.lit}
                    />
                  )}
                  <View
                    style={[
                      s.star,
                      point.lit && s.litStar,
                      { left: point.x - 2.5, top: point.y - 2.5 },
                    ]}
                  />
                </React.Fragment>
              ))
            : rows.map((branch, index) => {
                const side = (seed + index) % 2 === 0 ? -1 : 1;
                const step = (index + 1) / (rows.length + 1);
                const bend = {
                  x: root.x + side * width * 0.12,
                  y: height * (0.12 + step * 0.76),
                };
                const span = 0.74 + ((seed + index * 19) % 27) / 100;
                const stars = (compact ? [1, 25, 100] : milestones).map(
                  (milestone, column) => ({
                    x:
                      root.x +
                      side *
                        width *
                        (0.15 + column * (compact ? 0.1 : 0.035)) *
                        span,
                    y:
                      bend.y +
                      Math.sin((seed % 17) + index + column * 0.5) *
                        (compact ? 2 : 5),
                    lit: branch.level >= milestone,
                  }),
                );
                return (
                  <View
                    key={branch.id}
                    style={selected && selected !== branch.id && s.faded}
                  >
                    <Line from={root} to={bend} lit={branch.level >= 1} />
                    {stars.map((point, column) => (
                      <React.Fragment key={column}>
                        <Line
                          from={stars[column - 1] ?? bend}
                          to={point}
                          lit={point.lit}
                        />
                        <View
                          style={[
                            s.star,
                            point.lit && s.litStar,
                            { left: point.x - 2.5, top: point.y - 2.5 },
                          ]}
                        />
                      </React.Fragment>
                    ))}
                  </View>
                );
              })}
          {rows.length > 0 && (
            <View style={[s.root, { left: root.x - 4, top: root.y - 4 }]} />
          )}
        </>
      )}
    </View>
  );
}

export function Constellation({
  id,
  rank,
  branches,
}: {
  id: string;
  rank: Rank;
  branches: Branch[];
}) {
  const [active, setActive] = useState<string>();
  return (
    <View style={s.panel}>
      <Text style={s.heading} accessibilityRole="header">
        {rank.name}
      </Text>
      <StarChart
        id={id}
        level={rank.level}
        branches={branches}
        selected={active}
      />
      <RPGProgress rank={rank} dark />
      {branches.length > 0 && (
        <Text style={s.legend}>◆ Marco alcançado · ◇ Marco pendente</Text>
      )}
      {branches.length ? (
        <View style={s.ledger}>
          <Text style={shared.label}>RAMOS DE EXERCÍCIOS</Text>
          {branches.map(branch => (
            <View key={branch.id} style={s.branch}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  branch.name + ', ' + formatXP(branch.xp) + ' XP'
                }
                accessibilityState={{ expanded: active === branch.id }}
                onPress={() =>
                  setActive(value =>
                    value === branch.id ? undefined : branch.id,
                  )
                }
                style={s.branchButton}
              >
                <Text style={s.branchName}>{branch.name}</Text>
                <Text style={s.branchXP}>{formatXP(branch.xp)} XP</Text>
              </Pressable>
              {active === branch.id && (
                <View style={s.thresholds}>
                  {milestones.map(level => {
                    const xp = formatXP(25 * level * level) + ' XP';
                    const reached = branch.level >= level;
                    return (
                      <Text
                        key={level}
                        accessibilityLabel={
                          xp + (reached ? ', alcançado' : ', pendente')
                        }
                        style={[s.threshold, reached && s.thresholdLit]}
                      >
                        {reached ? '◆ ' : '◇ '}
                        {xp}
                      </Text>
                    );
                  })}
                </View>
              )}
            </View>
          ))}
        </View>
      ) : (
        <Text style={shared.body}>Nenhum exercício vinculado.</Text>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  panel: {
    backgroundColor: palette.night,
    borderColor: palette.edge,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  heading: {
    color: palette.ivory,
    fontFamily: serif,
    fontSize: 28,
    fontWeight: '700',
  },
  sky: { position: 'relative', overflow: 'hidden' },
  skyDetail: {
    backgroundColor: palette.canvas,
    borderWidth: 1,
    borderColor: palette.nightEdge,
  },
  orbit: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderWidth: 1,
    borderColor: palette.nightEdge,
    transform: [{ rotate: '45deg' }],
  },
  line: { position: 'absolute', height: 1, backgroundColor: '#6b6095' },
  litLine: { backgroundColor: palette.gold },
  star: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderWidth: 1,
    borderColor: '#a89dcc',
    backgroundColor: palette.night,
  },
  litStar: { borderColor: palette.gold, backgroundColor: palette.gold },
  root: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderColor: palette.gold,
    backgroundColor: palette.rust,
    borderWidth: 1,
    transform: [{ rotate: '45deg' }],
  },
  faded: { opacity: 0.45 },
  legend: { color: palette.dim, fontFamily: mono, fontSize: 11 },
  ledger: { gap: 7 },
  branch: {
    borderColor: palette.nightEdge,
    borderWidth: 1,
    backgroundColor: palette.paper,
  },
  branchButton: {
    minHeight: 44,
    padding: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  branchName: { color: palette.ink, fontSize: 15, flex: 1 },
  branchXP: { color: palette.gold, fontFamily: mono, fontSize: 12 },
  thresholds: { flexDirection: 'row', flexWrap: 'wrap', padding: 8, gap: 6 },
  threshold: {
    padding: 4,
    color: palette.dim,
    borderWidth: 1,
    borderColor: palette.nightEdge,
    fontFamily: mono,
    fontSize: 12,
  },
  thresholdLit: { color: palette.gold, borderColor: palette.rust },
});
