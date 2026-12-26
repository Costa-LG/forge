import React from 'react';
import { type ScrollView } from 'react-native';
import { type Section, usePractice } from './practice';
import { Card } from './components/atoms/Card';
import { PracticeStatus } from './components/molecules/PracticeStatus';
import { Calendar } from './components/organisms/Calendar';
import { AppLayout } from './components/templates/AppLayout';
import { Today } from './components/pages/Today';
import { Profile } from './components/pages/Profile';
import { Settings } from './components/pages/Settings';
import { Flow } from './components/pages/Flow';

export default function App() {
  const { day, busy, error, load } = usePractice();
  const [section, select] = React.useState<Section>('Hoje');
  const [menu, setMenu] = React.useState(false);
  const [illustration, setIllustration] = React.useState(true);
  const scroll = React.useRef<ScrollView>(null);
  function openMission() {
    go('Hoje');
    scroll.current?.scrollTo({ y: 0 });
  }
  function go(target: Section) {
    select(target);
    setMenu(false);
  }
  return (
    <AppLayout
      section={section}
      go={go}
      scroll={scroll}
      menu={menu}
      onToggle={() => setMenu(!menu)}
      xp={day?.xp}
    >
      <PracticeStatus busy={busy} error={error} onRetry={() => load()} />
      {day && section === 'Hoje' && (
        <Today
          day={day}
          illustration={illustration}
          onOpen={openMission}
          onComplete={busy || error ? undefined : () => load(day.date)}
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
      {section === 'Fluxograma' && <Flow onOpen={() => go('Hoje')} />}
    </AppLayout>
  );
}
