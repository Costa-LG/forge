import React from 'react';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { ProgressSpinner } from 'primereact/progressspinner';

export function PracticeStatus({
  busy,
  error,
  onRetry,
}: {
  busy: boolean;
  error: boolean;
  onRetry: () => void;
}) {
  return (
    <>
      {busy && <ProgressSpinner aria-label="Atualizando missão" />}
      {error && (
        <div className="row">
          <Message
            severity="error"
            text="Não foi possível confirmar o treino."
          />
          <Button
            icon="pi pi-refresh"
            label="Tentar novamente"
            onClick={onRetry}
          />
        </div>
      )}
    </>
  );
}
