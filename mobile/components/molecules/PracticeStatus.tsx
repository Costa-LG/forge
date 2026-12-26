import React from 'react';
import { Text, ActivityIndicator } from 'react-native';
import { ActionButton } from '../atoms/ActionButton';
import { shared, rust } from '../styles';

export function PracticeStatus({
  error,
  busy,
  onRetry,
}: {
  error: boolean;
  busy: boolean;
  onRetry: () => void;
}) {
  return (
    <>
      {error && (
        <Text accessibilityRole="alert" style={shared.body}>
          Não foi possível confirmar o treino. Verifique a conexão e recarregue
          a missão.
        </Text>
      )}
      {busy ? (
        <ActivityIndicator
          color={rust}
          accessibilityLabel="Atualizando missão"
        />
      ) : (
        error && <ActionButton label="Tentar novamente" onPress={onRetry} />
      )}
    </>
  );
}
