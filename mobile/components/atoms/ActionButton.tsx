import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { shared, rust } from '../styles';

export function ActionButton({
  label,
  onPress,
  dimOnPress,
}: {
  label: string;
  onPress: () => void;
  dimOnPress?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        dimOnPress && pressed && shared.pressed,
      ]}
    >
      <Text style={s.action}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  button: {
    backgroundColor: rust,
    padding: 17,
    borderRadius: 16,
    marginTop: 10,
  },
  action: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
});
