import React from 'react';
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native';
import { Card } from '../atoms/Card';
import { Mission } from '../organisms/Mission';
import { Calendar } from '../organisms/Calendar';
import { shared } from '../styles';

export function Today({
  onOpen,
  ...mission
}: React.ComponentProps<typeof Mission> & { onOpen: () => void }) {
  const split = useWindowDimensions().width >= 1090;
  return (
    <View style={[s.panels, split && s.split]}>
      <Card style={split && s.grow}>
        <Mission {...mission} />
      </Card>
      <Card style={split && s.aside}>
        <Text style={shared.label}>SEU RITMO</Text>
        <Calendar day={mission.day} onOpen={onOpen} />
      </Card>
    </View>
  );
}

const s = StyleSheet.create({
  panels: { gap: 24 },
  split: { flexDirection: 'row', alignItems: 'flex-start' },
  grow: { flex: 1 },
  aside: { width: 320 },
});
