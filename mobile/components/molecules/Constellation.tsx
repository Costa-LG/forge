import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { type Rank } from '../../practice';
import { palette, serif } from '../styles';
import { RPGProgress } from './RPGProgress';

const milestones = [0, 1, 5, 10, 25, 50, 100, 150, 200];
const ring = Array.from({ length: 12 }, (_, index) => (index * Math.PI) / 6);
const dust = [
  [11, 18],
  [16, 67],
  [23, 12],
  [25, 81],
  [32, 30],
  [38, 86],
  [46, 9],
  [48, 62],
  [57, 18],
  [63, 79],
  [71, 9],
  [77, 45],
  [83, 65],
  [86, 19],
  [92, 49],
  [10, 48],
  [54, 89],
  [72, 68],
];

export function Constellation({ id, rank }: { id: string; rank: Rank }) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  // IDs keep a talent's shape consistent across every class that includes it.
  const seed = Array.from(id).reduce(
    (value, char) => (value * 31 + char.charCodeAt(0)) % 65521,
    0,
  );
  const points = milestones.map((level, index) => ({
    level,
    x: (0.12 + index * 0.095) * size.width,
    y:
      (0.72 - index * 0.052 + 0.16 * Math.sin(index * 1.33 + (seed % 19))) *
      size.height,
  }));
  const current = points.findIndex(
    (point, index) =>
      point.level <= rank.level &&
      (points[index + 1]?.level ?? Infinity) > rank.level,
  );
  return (
    <View style={s.panel}>
      <Text style={s.heading} accessibilityRole="header">
        {rank.name}
      </Text>
      <View
        aria-hidden
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={s.sky}
        onLayout={({
          nativeEvent: {
            layout: { width, height },
          },
        }) => setSize({ width, height })}
      >
        {size.width > 0 && (
          <>
            <View
              style={[
                s.circle,
                s.outerCircle,
                {
                  left: (size.width - 146) / 2,
                  top: (size.height - 146) / 2,
                },
              ]}
            />
            <View
              style={[
                s.circle,
                s.innerCircle,
                {
                  left: (size.width - 114) / 2,
                  top: (size.height - 114) / 2,
                },
              ]}
            />
            {dust.map(([x, y]) => (
              <View
                key={x}
                style={[
                  s.dust,
                  {
                    left: (x * size.width) / 100,
                    top: (y * size.height) / 100,
                  },
                ]}
              />
            ))}
            {points.slice(1).map((end, index) => {
              const start = points[index];
              const dx = end.x - start.x;
              const dy = end.y - start.y;
              const length = Math.hypot(dx, dy);
              return (
                <View
                  key={end.level}
                  style={[
                    s.line,
                    index < current && s.litLine,
                    {
                      width: length,
                      left: (start.x + end.x - length) / 2,
                      top: (start.y + end.y) / 2,
                      transform: [{ rotate: Math.atan2(dy, dx) + 'rad' }],
                    },
                  ]}
                />
              );
            })}
            {points.map(({ level, x, y }, index) => (
              <View
                key={level}
                style={[
                  s.star,
                  index <= current && s.litStar,
                  { left: x - 5, top: y - 5 },
                ]}
              >
                {index === current && (
                  <>
                    <View style={s.halo} />
                    {ring.map((angle, step) => (
                      <View
                        key={step}
                        style={[
                          s.tick,
                          step < Math.floor(rank.fraction * ring.length) &&
                            s.litStar,
                          {
                            left: 3 + Math.sin(angle) * 13,
                            top: 3 - Math.cos(angle) * 13,
                          },
                        ]}
                      />
                    ))}
                  </>
                )}
              </View>
            ))}
          </>
        )}
      </View>
      <RPGProgress rank={rank} dark />
    </View>
  );
}

const s = StyleSheet.create({
  panel: {
    backgroundColor: palette.night,
    borderColor: palette.nightEdge,
    borderWidth: 1,
    padding: 17,
    gap: 9,
  },
  heading: {
    color: palette.ivory,
    fontFamily: serif,
    fontSize: 28,
    fontWeight: '700',
  },
  sky: {
    height: 174,
    overflow: 'hidden',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#394536',
  },
  circle: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#394536',
    borderRadius: 80,
  },
  outerCircle: { width: 146, height: 146 },
  innerCircle: { width: 114, height: 114 },
  dust: {
    position: 'absolute',
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#78836b',
  },
  line: { position: 'absolute', height: 1, backgroundColor: '#8a927b' },
  litLine: { backgroundColor: palette.gold },
  star: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#b6ba9e',
    backgroundColor: palette.night,
  },
  litStar: { borderColor: palette.gold, backgroundColor: palette.gold },
  tick: {
    position: 'absolute',
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: palette.nightEdge,
  },
  halo: {
    position: 'absolute',
    width: 20,
    height: 20,
    left: -6,
    top: -6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: palette.gold,
  },
});
