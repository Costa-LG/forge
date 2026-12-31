import React from 'react';
import { View, type ViewProps, StyleSheet } from 'react-native';
import { palette } from '../styles';

export function Card({
  style,
  children,
}: Pick<ViewProps, 'style' | 'children'>) {
  return <View style={[s.card, style]}>{children}</View>;
}

const s = StyleSheet.create({
  card: {
    padding: 20,

    borderColor: palette.edge,
    borderWidth: 1,
    backgroundColor: palette.paper,
    gap: 16,
  },
});
