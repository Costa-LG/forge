import React, { useState } from 'react';
import {
  useWindowDimensions,
  Switch,
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Calendar } from './Calendar';
import { Sketch } from './Sketch';
import { usePractice, sections, path, instructions, format } from './practice';
export default function App() {
  const { day, busy, error, load } = usePractice();
  const { width } = useWindowDimensions();
  const wide = width >= 800;
  const split = width >= 1090;
  const [section, select] = useState('Hoje');
  const [menu, setMenu] = useState(false);
  const [illustration, setIllustration] = useState(true);
  const scroll = React.useRef<ScrollView>(null);
  function openMission() {
    go('Hoje');
    scroll.current?.scrollTo({ y: 0 });
  }
  function go(target: string) {
    select(target);
    setMenu(false);
  }
  const links = (
    <View style={s.links}>
      {sections.map((title, i) => (
        <Pressable
          key={title}
          accessibilityRole="button"
          accessibilityState={{ selected: title === section }}
          style={({ pressed }) => [
            s.link,
            section === title && s.active,
            pressed && s.pressed,
          ]}
          onPress={() => go(title)}
        >
          <Text style={[s.icon, section === title && s.light]}>
            {['◉', '⑂', '▦', '◎', '⚙'][i]}
          </Text>
          <Text style={[s.linkText, section === title && s.light]}>
            {title}
          </Text>
        </Pressable>
      ))}
    </View>
  );
  return (
    <View style={[s.page, wide && s.desktop]}>
      <StatusBar barStyle="light-content" />
      <View style={[s.sidebar, wide && s.rail]}>
        <View style={s.row}>
          <Text style={s.logo}>
            Forge<Text style={s.dot}>.</Text>
          </Text>
          {!wide && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={menu ? 'Fechar menu' : 'Abrir menu'}
              onPress={() => setMenu(!menu)}
            >
              <Text style={s.menu}>{menu ? '×' : '☰'}</Text>
            </Pressable>
          )}
        </View>
        {(wide || menu) && links}
      </View>
      <ScrollView
        ref={scroll}
        key={section}
        contentContainerStyle={[s.content, wide && s.roomy]}
      >
        <View style={s.row}>
          <Text style={s.title}>{section}</Text>
          {day && <Text style={s.xp}>{day.xp} XP</Text>}
        </View>
        {error && (
          <Text accessibilityRole="alert" style={s.body}>
            Não foi possível confirmar o treino. Verifique a conexão e
            recarregue a missão.
          </Text>
        )}
        {busy ? (
          <ActivityIndicator
            color={rust}
            accessibilityLabel="Atualizando missão"
          />
        ) : (
          error && (
            <Pressable
              accessibilityRole="button"
              onPress={() => load()}
              style={s.button}
            >
              <Text style={s.action}>Tentar novamente</Text>
            </Pressable>
          )
        )}
        {day && section === 'Hoje' && (
          <View style={[s.panels, split && s.split]}>
            <View style={[s.card, split && s.grow]}>
              <View style={s.row}>
                <Text style={s.label}>MISSÃO DO DIA</Text>
                <Text style={s.label}>{format(day.date)}</Text>
              </View>
              <Text style={s.heading}>{path[1]}</Text>
              {illustration && <Sketch />}
              <View style={s.row}>
                <Text style={s.label}>DESENHO · 10 PÁGINAS</Text>
                <Text style={s.reward}>+{day.reward} XP</Text>
              </View>
              <Text style={s.heading}>{path[2]}</Text>
              <Text style={s.body}>{instructions}</Text>
              {day.done ? (
                <View style={s.success}>
                  <Text style={s.confirmed}>✓ Missão concluída</Text>
                  <Text style={s.body}>Treino registrado. Volte amanhã!</Text>
                </View>
              ) : (
                !busy &&
                !error && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => load(day.date)}
                    style={({ pressed }) => [s.button, pressed && s.pressed]}
                  >
                    <Text style={s.action}>Concluir missão</Text>
                  </Pressable>
                )
              )}
            </View>
            <View style={[s.card, split && s.aside]}>
              <Text style={s.label}>SEU RITMO</Text>
              <Calendar day={day} onOpen={openMission} />
            </View>
          </View>
        )}
        {day && section === 'Calendário' && (
          <View style={s.card}>
            <Calendar day={day} onOpen={openMission} />
          </View>
        )}
        {day && section === 'Perfil' && (
          <View style={s.card}>
            <Text style={s.label}>PERFIL PESSOAL</Text>
            <Text style={s.heading}>Desenho</Text>
            <Text style={s.body}>Dias de treino · {day.history.length}</Text>
            <Text style={s.label}>ÚLTIMO TREINO</Text>
            <Text style={s.body}>
              {day.history.length
                ? format(day.history[day.history.length - 1])
                : 'Nenhum treino registrado'}
            </Text>
          </View>
        )}
        {section === 'Configurações' && (
          <View style={s.card}>
            <View style={s.row}>
              <Text style={s.body}>Exibir ilustração</Text>
              <Switch
                accessibilityLabel="Exibir ilustração"
                value={illustration}
                onValueChange={value => {
                  setIllustration(value);
                }}
              />
            </View>
          </View>
        )}
        {section === 'Fluxograma' && (
          <View style={[s.card, s.flow]}>
            <Text style={s.label}>TRILHA ATUAL</Text>
            {path.map((title, i) => (
              <React.Fragment key={title}>
                <Text style={s.node}>{title}</Text>
                {i < 2 && <Text style={s.arrow}>↓</Text>}
              </React.Fragment>
            ))}
            <Pressable
              accessibilityRole="button"
              onPress={() => go('Hoje')}
              style={s.button}
            >
              <Text style={s.action}>Abrir missão</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
const ink = '#192d33',
  rust = '#ad3a16';
const s = StyleSheet.create({
  desktop: { flexDirection: 'row' },
  sidebar: {
    backgroundColor: '#133640',
    padding: 18,
    paddingTop: Platform.OS === 'ios' ? 56 : 18,
  },
  rail: { width: 224, paddingTop: 36 },
  menu: { color: 'white', fontSize: 26 },
  links: { gap: 6, marginTop: 24 },
  link: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    padding: 13,
    borderRadius: 12,
  },
  linkText: { color: '#d2e2e2', fontWeight: '600', fontSize: 16 },
  icon: { fontSize: 21, color: '#99c4c8', width: 24, textAlign: 'center' },
  light: { color: 'white' },
  active: { backgroundColor: '#28505b' },
  dot: { color: '#ff975e' },
  roomy: { padding: 42, gap: 32 },
  panels: { gap: 24 },
  split: { flexDirection: 'row', alignItems: 'flex-start' },
  grow: { flex: 1 },
  aside: { width: 320 },
  card: {
    padding: 20,
    borderRadius: 20,
    borderColor: '#e6e2da',
    borderWidth: 1,
    backgroundColor: '#fff',
    gap: 16,
  },
  flow: { alignItems: 'center', gap: 8 },
  node: {
    color: ink,
    fontWeight: '700',
    fontSize: 17,
    textAlign: 'center',
    padding: 16,
    backgroundColor: '#e3efed',
    width: '100%',
    maxWidth: 370,
    borderRadius: 12,
  },
  arrow: { color: rust, fontSize: 24 },
  page: {
    flex: 1,
    backgroundColor: '#fbf9f3',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  content: {
    maxWidth: 1280,
    width: '100%',
    alignSelf: 'center',
    padding: 14,
    paddingBottom: 54,
    gap: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  logo: {
    paddingLeft: 10,
    color: 'white',
    fontWeight: '900',
    fontSize: 31,
    letterSpacing: -1.5,
  },
  xp: {
    color: rust,
    fontSize: 15,
    fontWeight: '800',
    backgroundColor: '#fce6d7',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 22,
  },
  label: {
    fontWeight: '700',
    fontSize: 12,
    color: '#526469',
    letterSpacing: 1.3,
  },
  reward: { color: rust, fontWeight: '800', fontSize: 15 },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: ink,
    letterSpacing: -1.2,
  },
  heading: {
    fontSize: 23,
    color: ink,
    fontWeight: '700',

    letterSpacing: -0.5,
  },
  body: { fontSize: 17, color: '#435658', lineHeight: 25 },
  button: {
    backgroundColor: rust,
    padding: 17,
    borderRadius: 16,
    marginTop: 10,
  },
  pressed: { opacity: 0.8 },
  action: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  success: {
    backgroundColor: '#deefe4',
    padding: 17,
    borderRadius: 16,
    gap: 4,
  },
  confirmed: { color: '#165b43', fontWeight: '700', fontSize: 19 },
});
