import React from 'react';
import { StyleSheet, View } from 'react-native';
export function Sketch() {
  return (
    <View style={s.sketch} accessible={false}>
      {Array.from({ length: 30 }, (_, i) => (
        <View key={i} style={[s.grid, { left: i * 30 }]} />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <View key={i} style={[s.grid, s.horizontal, { top: i * 30 }]} />
      ))}
      {[-24, 0, 32].map((angle, i) => (
        <View
          key={angle}
          style={[
            s.cylinder,
            {
              transform: [
                { rotate: angle + 'deg' },
                { scale: i === 1 ? 1 : 0.72 },
              ],
            },
          ]}
        >
          <View style={s.axis} />
          <View style={s.wall} />
          {[0, 40, 80].map(top => (
            <View key={top} style={[s.ring, { top }, top === 40 && s.guide]} />
          ))}
        </View>
      ))}
    </View>
  );
}
const s = StyleSheet.create({
  sketch: {
    backgroundColor: '#100d20',
    borderRadius: 20,
    height: 190,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    overflow: 'hidden',
    marginBottom: 6,
  },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 1,
    height: 190,
    backgroundColor: '#241931',
  },
  horizontal: { width: '100%', height: 1 },
  cylinder: { width: 78, height: 114 },
  wall: {
    position: 'absolute',
    top: 17,
    borderColor: '#e5cac3',
    borderLeftWidth: 2,
    borderRightWidth: 2,
    width: 78,
    height: 80,
  },
  ring: {
    position: 'absolute',
    width: 78,
    height: 78,
    marginTop: -22,
    transform: [{ scaleY: 34 / 78 }],
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#e5cac3',
  },
  guide: { opacity: 0.45, borderWidth: 1 },
  axis: {
    position: 'absolute',
    left: 38,
    top: -20,
    width: 2,
    height: 154,
    backgroundColor: '#f2c887',
  },
});
