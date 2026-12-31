import React from 'react';
import { View, type ViewProps, StyleSheet } from 'react-native';
import { PixelBrush } from './PixelBrush';
import { palette } from '../styles';

export function Card({
  style,
  children,
}: Pick<ViewProps, 'style' | 'children'>) {
  return (
    <View style={[s.card, style]}>
      <PixelBrush />
      {children}
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    padding: 18,
    borderColor: palette.edge,
    borderWidth: 1,
    backgroundColor: palette.paper,
    gap: 16,
  },
});
