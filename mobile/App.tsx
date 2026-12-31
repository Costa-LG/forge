import React from 'react';
import { type PracticeChoice, type Section, usePractice } from './practice';
import { Card } from './components/atoms/Card';
import { PracticeStatus } from './components/molecules/PracticeStatus';
import { Calendar } from './components/organisms/Calendar';
import { AppLayout } from './components/templates/AppLayout';
import { Today } from './components/pages/Today';
import { Profile } from './components/pages/Profile';
import { Settings } from './components/pages/Settings';
import { Flow } from './components/pages/Flow';

export default function App() {
  const { day, busy, error, load, choose, choice } = usePractice();
  const [section, select] = React.useState<Section>('Hoje');
  const [menu, setMenu] = React.useState(false);
  const [illustration, setIllustration] = React.useState(true);
  function go(target: Section) {
    select(target);
    setMenu(false);
  }
  function openMission(mission?: PracticeChoice) {
    choose(mission);
    go('Hoje');
  }
  return (
    <AppLayout
      section={section}
      go={go}
      menu={menu}
      onToggle={() => setMenu(!menu)}
      xp={day?.xp}
    >
      <PracticeStatus busy={busy} error={error} onRetry={() => load()} />
      {day && section === 'Hoje' && (
        <Today
          key={day.date + ':' + (choice?.id ?? '')}
          choice={choice}
          onCancel={() => choose()}
          day={day}
          illustration={illustration}
          onCalendar={() => go('Calendário')}
          onComplete={
            busy || error
              ? undefined
              : (minutes, mastery) =>
                  load(day.date, minutes, mastery, choice?.id)
          }
        />
      )}
      {day && section === 'Calendário' && (
        <Card>
          <Calendar day={day} onOpen={openMission} />
        </Card>
      )}
      {day && section === 'Perfil' && <Profile day={day} />}
      {section === 'Configurações' && (
        <Settings illustration={illustration} onChange={setIllustration} />
      )}
      {section === 'Fluxograma' && <Flow onOpen={openMission} day={day} />}
    </AppLayout>
  );
}
