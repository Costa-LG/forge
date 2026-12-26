import React from 'react';
import { View, type ViewProps, StyleSheet } from 'react-native';

export function Card({
  style,
  children,
}: Pick<ViewProps, 'style' | 'children'>) {
  return <View style={[s.card, style]}>{children}</View>;
}

const s = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 20,
    borderColor: '#e6e2da',
    borderWidth: 1,
    backgroundColor: '#fff',
    gap: 16,
  },
});
