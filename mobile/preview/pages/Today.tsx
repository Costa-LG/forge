import React from 'react';
import { Mission } from '../organisms/Mission';
import { History } from '../organisms/History';

export function Today({
  onCalendar,
  ...mission
}: React.ComponentProps<typeof Mission> & { onCalendar: () => void }) {
  return (
    <div className="panels">
      <Mission {...mission} />
      <History day={mission.day} onCalendar={onCalendar} />
    </div>
  );
}
