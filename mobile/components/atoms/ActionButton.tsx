import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { shared, rust } from '../styles';

export function ActionButton({
  label,
  onPress,
  dimOnPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  dimOnPress?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        s.button,
        (disabled || (dimOnPress && pressed)) && shared.pressed,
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
