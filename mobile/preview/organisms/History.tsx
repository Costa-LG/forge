import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Card } from 'primereact/card';
import { Dialog } from 'primereact/dialog';
import { Divider } from 'primereact/divider';
import { Tag } from 'primereact/tag';
import { type Day, format, path, calendarReward } from '../../practice';

function asDate(iso: string) {
  return new Date(iso + 'T12:00:00');
}
function isoDate(year: number, month: number, day: number) {
  return [
    year,
    String(month + 1).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join('-');
}

export function History({ day, onOpen }: { day: Day; onOpen: () => void }) {
  const [selected, setSelected] = useState<string>();
  const reward = calendarReward(day, selected);
  const [view, setView] = useState(asDate(day.date));
  function renderDate(d: { year: number; month: number; day: number }) {
    const date = isoDate(d.year, d.month, d.day);
    return (
      <span
        className={
          date === day.date
            ? 'current'
            : day.history.includes(date)
            ? 'trained'
            : undefined
        }
      >
        {d.day}
      </span>
    );
  }
  const year = view.getFullYear();
  const month = view.getMonth();
  const disabledDates: Date[] = [];
  const days = new Date(year, month + 1, 0).getDate();
  for (let n = 1; n <= days; n++) {
    const date = isoDate(year, month, n);
    if (date < day.date && !day.history.includes(date))
      disabledDates.push(asDate(date));
  }
  const dates = day.history.map(asDate);
  const count = dates.filter(
    d =>
      d.getFullYear() === view.getFullYear() &&
      d.getMonth() === view.getMonth(),
  ).length;
  return (
    <Card className="history">
      <h3>Seu ritmo</h3>
      <Calendar
        inline
        disabledDates={disabledDates}
        onChange={({ value }) => {
          if (value)
            setSelected(
              isoDate(value.getFullYear(), value.getMonth(), value.getDate()),
            );
        }}
        dateTemplate={renderDate}
        viewDate={view}
        onViewDateChange={e => setView(e.value)}
        showOtherMonths={false}
      />
      <Dialog
        visible={!!selected}
        header={selected && format(selected)}
        onHide={() => setSelected(undefined)}
        dismissableMask
        className="training"
      >
        <div className="exercise-row">
          <Button
            text
            label={path[2]}
            onClick={() => {
              setSelected(undefined);
              onOpen();
            }}
          />
          <Tag
            rounded
            className={reward.earned ? 'earned' : undefined}
            icon={reward.earned ? 'pi pi-check' : 'pi pi-bolt'}
            value={reward.label}
          />
        </div>
      </Dialog>
      <Divider />
      <Tag
        icon="pi pi-check-circle"
        value={
          count +
          ' ' +
          (count === 1 ? 'dia de treino' : 'dias de treino') +
          ' no mês'
        }
      />
    </Card>
  );
}
