import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { Card } from '../atoms/Card';
import { ActionButton } from '../atoms/ActionButton';
import { path } from '../../practice';
import { shared, rust, ink } from '../styles';

export function Flow({ onOpen }: { onOpen: () => void }) {
  return (
    <Card style={s.flow}>
      <Text style={shared.label}>TRILHA ATUAL</Text>
      {path.map((title, i) => (
        <React.Fragment key={title}>
          <Text style={s.node}>{title}</Text>
          {i < 2 && <Text style={s.arrow}>↓</Text>}
        </React.Fragment>
      ))}
      <ActionButton label="Abrir missão" onPress={onOpen} />
    </Card>
  );
}

const s = StyleSheet.create({
  flow: { alignItems: 'center', gap: 8 },
  node: {
    color: ink,
    fontWeight: '700',
    fontSize: 17,
    textAlign: 'center',
    padding: 16,
    backgroundColor: '#e3efed',
    width: '100%',
    maxWidth: 370,
    borderRadius: 12,
  },
  arrow: { color: rust, fontSize: 24 },
});
