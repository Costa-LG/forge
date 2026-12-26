import React from 'react';
import {
  Pressable,
  View,
  Text,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { Card } from '../atoms/Card';
import { Mission } from '../organisms/Mission';
import { Calendar } from '../organisms/Calendar';
import { shared, rust } from '../styles';

export function Today({
  onCalendar,
  ...mission
}: React.ComponentProps<typeof Mission> & { onCalendar: () => void }) {
  const split = useWindowDimensions().width >= 1090;
  return (
    <View style={[s.panels, split && s.split]}>
      <Card style={split && s.grow}>
        <Mission {...mission} />
      </Card>
      <Card style={split && s.aside}>
        <View style={shared.row}>
          <Text style={shared.label}>SEU RITMO</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir calendário"
            hitSlop={8}
            onPress={onCalendar}
          >
            <Text style={s.icon}>▦</Text>
          </Pressable>
        </View>
        <Calendar day={mission.day} />
      </Card>
    </View>
  );
}

const s = StyleSheet.create({
  icon: { color: rust, fontSize: 24 },
  panels: { gap: 24 },
  split: { flexDirection: 'row', alignItems: 'flex-start' },
  grow: { flex: 1 },
  aside: { width: 320 },
});
