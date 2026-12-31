import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { addLocale, locale } from 'primereact/api';
import 'primereact/resources/themes/lara-light-teal/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './styles.css';
import {
  type PracticeChoice,
  type Section,
  sections,
  usePractice,
} from '../practice';
import { PracticeStatus } from './molecules/PracticeStatus';
import { History } from './organisms/History';
import { AppLayout } from './templates/AppLayout';
import { Today } from './pages/Today';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Flow } from '../components/pages/Flow';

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

function sectionFromAddress(): Section {
  return (
    sections.find(
      label =>
        '#' + encodeURIComponent(label.toLowerCase()) === window.location.hash,
    ) ?? 'Hoje'
  );
}

function Forge() {
  const { day, busy, error, load, choose, choice } = usePractice();
  const [section, setSection] = useState(sectionFromAddress);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(
    window.localStorage.getItem('illustration') !== 'false',
  );
  useEffect(() => {
    function syncSection() {
      setSection(sectionFromAddress());
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', syncSection);
    return () => window.removeEventListener('hashchange', syncSection);
  }, []);

  function go(label: Section) {
    window.location.hash = label.toLowerCase();
    setOpen(false);
    window.scrollTo(0, 0);
  }

  function changeIllustration(value: boolean) {
    window.localStorage.setItem('illustration', String(value));
    setShow(value);
  }
  function openMission(mission?: PracticeChoice) {
    choose(mission);
    go('Hoje');
  }
  return (
    <AppLayout
      section={section}
      go={go}
      open={open}
      setOpen={setOpen}
      xp={day?.xp}
    >
      <PracticeStatus busy={busy} error={error} onRetry={() => load()} />
      {day && section === 'Hoje' && (
        <Today
          key={day.date + ':' + (choice?.id ?? '')}
          choice={choice}
          onCancel={() => choose()}
          day={day}
          show={show}
          disabled={busy || error}
          onComplete={(minutes, mastery) =>
            load(day.date, minutes, mastery, choice?.id)
          }
          onCalendar={() => go('Calendário')}
        />
      )}
      {day && section === 'Calendário' && (
        <History day={day} onOpen={openMission} />
      )}
      {section === 'Fluxograma' && <Flow onOpen={openMission} day={day} />}
      {day && section === 'Perfil' && <Profile day={day} />}
      {section === 'Configurações' && (
        <Settings show={show} onChange={changeIllustration} />
      )}
    </AppLayout>
  );
}

createRoot(document.getElementById('root')!).render(<Forge />);
