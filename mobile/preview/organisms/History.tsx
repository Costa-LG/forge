import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Card } from 'primereact/card';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { previewPosition } from '../../components/previewPosition';
import {
  drawingSchedule,
  drawingStudyTime,
} from '../../components/drawingSchedule';
import { type Day, path, calendarReward } from '../../practice';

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

function positionPreview(event: React.PointerEvent<HTMLTableCellElement>) {
  const preview =
    event.currentTarget.querySelector<HTMLElement>('.day-preview');
  if (!preview || event.pointerType === 'touch') return;
  const { left, top } = previewPosition(
    event.currentTarget.getBoundingClientRect(),
    preview.getBoundingClientRect(),
    { width: document.documentElement.clientWidth, height: window.innerHeight },
  );
  preview.style.left = `${left}px`;
  preview.style.top = `${top}px`;
}

type HistoryProps = { day: Day } & (
  | { onCalendar: () => void; onOpen?: never }
  | { onOpen: () => void; onCalendar?: never }
);
export function History({ day, onOpen, onCalendar }: HistoryProps) {
  const [selected, setSelected] = useState<string>();
  const [view, setView] = useState(asDate(day.date));
  const study = selected ? drawingSchedule[selected] : undefined;

  function rewardTag(date: string) {
    const reward = calendarReward(day, date);
    return (
      <Tag
        rounded
        className={reward.earned ? 'earned' : undefined}
        icon={reward.earned ? 'pi pi-check' : 'pi pi-bolt'}
        value={reward.label}
      />
    );
  }
  function renderDate(d: { year: number; month: number; day: number }) {
    const date = isoDate(d.year, d.month, d.day);
    const done = day.history.includes(date);
    const planned = !!onOpen && !!drawingSchedule[date];
    const missed = date < day.date && !done && !planned;
    return (
      <>
        <span
          className={
            date === day.date
              ? 'current'
              : done
              ? 'trained'
              : missed
              ? 'missed'
              : undefined
          }
        >
          <span className={planned ? 'study-date' : undefined}>{d.day}</span>
          {planned && (
            <span className="p-hidden-accessible">, estudo planejado</span>
          )}
        </span>
        {onCalendar && !missed && (
          <span role="tooltip" className="day-preview exercise-row">
            {path[2]}
            {rewardTag(date)}
          </span>
        )}
      </>
    );
  }
  const year = view.getFullYear();
  const month = view.getMonth();
  const disabledDates: Date[] = [];
  const days = new Date(year, month + 1, 0).getDate();
  let hasPlanned = false;
  for (let n = 1; n <= days; n++) {
    const date = isoDate(year, month, n);
    if (onOpen && drawingSchedule[date]) hasPlanned = true;
    else if (onCalendar || (date < day.date && !day.history.includes(date)))
      disabledDates.push(asDate(date));
  }
  return (
    <Card className="history">
      <div className="row">
        <h3>Seu ritmo</h3>
        {onCalendar && (
          <Button
            text
            rounded
            icon="pi pi-calendar"
            aria-label="Abrir calendário"
            onClick={onCalendar}
          />
        )}
      </div>
      <Calendar
        inline
        className={onCalendar ? 'calendar-preview' : undefined}
        pt={
          onCalendar ? { day: { onPointerEnter: positionPreview } } : undefined
        }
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
      {hasPlanned && <p>Datas sublinhadas têm estudos planejados.</p>}
      {onOpen && (
        <Dialog
          visible={!!selected}
          header={
            study ? (
              study.title
            ) : (
              <span className="p-hidden-accessible">Exercício</span>
            )
          }
          draggable={false}
          resizable={false}
          blockScroll
          onHide={() => setSelected(undefined)}
          dismissableMask
          className={study ? 'training study-dialog' : 'training'}
        >
          {study && (
            <>
              <p>
                {drawingStudyTime} · {study.minutes} min · horário de Brasília
              </p>
              <p>{study.instructions}</p>
            </>
          )}
          {selected &&
            (!study ||
              selected === day.date ||
              day.history.includes(selected)) && (
              <div className="exercise-row">
                <Button
                  text
                  label={path[2]}
                  onClick={() => {
                    setSelected(undefined);
                    onOpen();
                  }}
                />
                {rewardTag(selected)}
              </div>
            )}
        </Dialog>
      )}
    </Card>
  );
}
