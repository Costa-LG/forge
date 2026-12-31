import React from 'react';
import { Text, View, Switch } from 'react-native';
import { Card } from '../atoms/Card';
import { palette, shared } from '../styles';

export function Settings({
  illustration,
  onChange,
}: {
  illustration: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <Card>
      <View style={shared.row}>
        <Text style={shared.body}>Exibir ilustração</Text>
        <Switch
          trackColor={{ true: palette.forest, false: palette.edge }}
          accessibilityLabel="Exibir ilustração"
          value={illustration}
          onValueChange={onChange}
        />
      </View>
    </Card>
  );
}
