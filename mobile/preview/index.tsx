import type { Day } from '../practice';
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { addLocale, locale } from 'primereact/api';
import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Card } from 'primereact/card';
import { Dialog } from 'primereact/dialog';
import { Divider } from 'primereact/divider';
import { InputSwitch } from 'primereact/inputswitch';
import { Menu } from 'primereact/menu';
import { Message } from 'primereact/message';
import { OrganizationChart } from 'primereact/organizationchart';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Sidebar } from 'primereact/sidebar';
import { Tag } from 'primereact/tag';
import { Toolbar } from 'primereact/toolbar';
import 'primereact/resources/themes/lara-light-teal/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './styles.css';
import { Sketch } from '../Sketch';
import {
  usePractice,
  sections,
  path,
  instructions,
  format,
  calendarReward,
} from '../practice';

const months =
  'Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro'.split(
    ' ',
  );
addLocale('pt-BR', {
  dayNames: [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
  ],
  dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  dayNamesMin: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'],
  monthNames: months,
  monthNamesShort: months.map(m => m.slice(0, 3)),
  prevMonth: 'Mês anterior',
  nextMonth: 'Próximo mês',
  prevYear: 'Ano anterior',
  nextYear: 'Próximo ano',
  chooseYear: 'Escolher ano',
  chooseMonth: 'Escolher mês',
  aria: { close: 'Fechar' },
});
locale('pt-BR');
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
function History({ day, onOpen }: { day: Day; onOpen: () => void }) {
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
const icons = ['home', 'sitemap', 'calendar', 'user', 'cog'];
const logo = (
  <strong className="logo">
    Forge<span>.</span>
  </strong>
);
const nodes = [
  {
    label: path[0],
    expanded: true,
    children: [
      { label: path[1], expanded: true, children: [{ label: path[2] }] },
    ],
  },
];
function Forge() {
  const { day, busy, error, load } = usePractice();
  const [section, setSection] = useState('Hoje');
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(
    window.localStorage.getItem('illustration') !== 'false',
  );
  function go(label: string) {
    setSection(label);
    setOpen(false);
    window.scrollTo(0, 0);
  }
  const menu = (
    <Menu
      aria-label="Seções"
      model={sections.map((label, i) => ({
        label,
        icon: 'pi pi-' + icons[i],
        className: section === label ? 'current' : '',
        command: () => go(label),
      }))}
    />
  );
  return (
    <>
      <aside>
        {logo}
        {menu}
      </aside>
      <Sidebar
        className="drawer"
        header={logo}
        visible={open}
        onHide={() => setOpen(false)}
      >
        {menu}
      </Sidebar>
      <main>
        <Toolbar
          start={
            <>
              <Button
                className="hamburger"
                text
                icon="pi pi-bars"
                aria-label="Abrir menu"
                onClick={() => setOpen(true)}
              />
              <h1>{section}</h1>
            </>
          }
          end={day && <Tag rounded icon="pi pi-bolt" value={day.xp + ' XP'} />}
        />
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
              onClick={() => load()}
            />
          </div>
        )}
        {day && section === 'Hoje' && (
          <div className="panels">
            <Card className="mission">
              <div className="row">
                <h3>Missão do dia</h3>
                <span>
                  <i className="pi pi-calendar" /> {format(day.date)}
                </span>
              </div>
              <h2>{path[1]}</h2>
              {show && <Sketch />}
              <div className="row">
                <h3>Desenho · 10 páginas</h3>
                <Tag icon="pi pi-bolt" value={'+' + day.reward + ' XP'} />
              </div>
              <h2>{path[2]}</h2>
              <p>{instructions}</p>
              {day.done ? (
                <Message
                  severity="success"
                  text="Missão concluída. Volte amanhã!"
                />
              ) : (
                <Button
                  label="Concluir missão"
                  icon="pi pi-check"
                  disabled={busy || error}
                  onClick={() => load(day.date)}
                />
              )}
            </Card>
            <History day={day} onOpen={() => go('Hoje')} />
          </div>
        )}
        {day && section === 'Calendário' && (
          <History day={day} onOpen={() => go('Hoje')} />
        )}
        {section === 'Fluxograma' && (
          <Card className="flow">
            <h3>Trilha atual</h3>
            <OrganizationChart
              value={nodes}
              nodeTemplate={node => node.label}
            />
            <Button
              label="Abrir missão"
              icon="pi pi-arrow-right"
              iconPos="right"
              onClick={() => go('Hoje')}
            />
          </Card>
        )}
        {day && section === 'Perfil' && (
          <Card>
            <Avatar icon="pi pi-user" size="large" shape="circle" />
            <h2>Perfil pessoal</h2>
            <p>Desenho</p>
            <Divider />
            <div className="row">
              Dias de treino
              <Tag value={String(day.history.length)} />
            </div>
            <div className="row">
              Último treino
              <span>
                {day.history.length
                  ? format(day.history[day.history.length - 1])
                  : 'Nenhum treino registrado'}
              </span>
            </div>
          </Card>
        )}
        {section === 'Configurações' && (
          <Card>
            <div className="row">
              <label htmlFor="sketch">Exibir ilustração</label>
              <InputSwitch
                inputId="sketch"
                checked={show}
                onChange={e => {
                  window.localStorage.setItem('illustration', String(e.value));
                  setShow(e.value);
                }}
              />
            </div>
          </Card>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById('root')!).render(<Forge />);
