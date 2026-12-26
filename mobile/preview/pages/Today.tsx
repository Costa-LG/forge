import React from 'react';
import { Mission } from '../organisms/Mission';
import { History } from '../organisms/History';

export function Today({
  onOpen,
  ...mission
}: React.ComponentProps<typeof Mission> & { onOpen: () => void }) {
  return (
    <div className="panels">
      <Mission {...mission} />
      <History day={mission.day} onOpen={onOpen} />
    </div>
  );
}
