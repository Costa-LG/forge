import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Card } from 'primereact/card';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { previewPosition } from '../../components/previewPosition';
import {
  type Day,
  drawingStudyTime,
  exerciseTitleForDate,
  calendarReward,
  reviewSummary,
} from '../../practice';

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
  const study = selected ? day.schedule?.[selected] : undefined;
  const suggestion = selected ? day.reviewPlan?.[selected] : undefined;
  const feedback = selected ? day.reviews?.[selected] : undefined;
  const selectedTitle = selected
    ? exerciseTitleForDate(day, selected)
    : undefined;

  function rewardTag(date: string) {
    const reward = calendarReward(day, date);
    if (reward === undefined) return null;
    return <Tag rounded className="earned" icon="pi pi-check" value={reward} />;
  }
  function renderDate(d: { year: number; month: number; day: number }) {
    const date = isoDate(d.year, d.month, d.day);
    const done = day.history.includes(date);
    const planned = !!day.schedule?.[date];
    const title = exerciseTitleForDate(day, date);
    const suggested = !!day.reviewPlan?.[date];
    return (
      <>
        <span
          className={
            date === day.date
              ? 'current'
              : done
              ? 'trained'
              : !title
              ? 'missed'
              : undefined
          }
        >
          <span
            className={[planned && 'study-date', suggested && 'suggested-date']
              .filter(Boolean)
              .join(' ')}
          >
            {d.day}
          </span>
          {suggested && (
            <span className="p-hidden-accessible">, revisão sugerida</span>
          )}
          {planned && (
            <span className="p-hidden-accessible">, estudo planejado</span>
          )}
        </span>
        {onCalendar && title && (
          <span role="tooltip" className="day-preview exercise-row">
            {title}
            {(done || date === day.date) && rewardTag(date)}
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
    if (day.schedule?.[date]) hasPlanned = true;
    if (onCalendar || !exerciseTitleForDate(day, date))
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
      {onOpen && hasPlanned && <p>Datas sublinhadas têm estudos planejados.</p>}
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
          {suggestion && <p>Revisão sugerida · {suggestion.title}</p>}
          {feedback && <p>{reviewSummary(feedback)}</p>}
          {selected &&
            selectedTitle &&
            (selected === day.date || day.history.includes(selected)) && (
              <div className="exercise-row">
                {selected === day.date ? (
                  <Button
                    text
                    label={
                      study && study.title === selectedTitle
                        ? 'Abrir missão'
                        : selectedTitle
                    }
                    onClick={() => {
                      setSelected(undefined);
                      onOpen();
                    }}
                  />
                ) : (
                  selectedTitle !== study?.title && <span>{selectedTitle}</span>
                )}
                {rewardTag(selected)}
              </div>
            )}
        </Dialog>
      )}
    </Card>
  );
}
