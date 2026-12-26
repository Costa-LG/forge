import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Day = { date: string; done: boolean; reward: number; xp: number };
const base = String(Platform.OS) === 'web' ? '' : 'http://127.0.0.1:8787';

function Sketch() {
  return (
    <View style={s.sketch} accessible={false}>
      {Array.from({ length: 15 }, (_, i) => (
        <View key={i} style={[s.grid, { left: i * 30 }]} />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <View key={i} style={[s.grid, s.horizontal, { top: i * 30 }]} />
      ))}
      {[-24, 0, 32].map((angle, i) => (
        <View
          key={angle}
          style={[
            s.cylinder,
            {
              transform: [
                { rotate: angle + 'deg' },
                { scale: i === 1 ? 1 : 0.72 },
              ],
            },
          ]}
        >
          <View style={s.axis} />
          <View style={s.wall} />
          {[0, 40, 80].map(top => (
            <View key={top} style={[s.ring, { top }, top === 40 && s.guide]} />
          ))}
        </View>
      ))}
    </View>
  );
}
export default function App() {
  const [day, setDay] = useState<Day>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  async function load(date?: string) {
    setBusy(true);
    setError(false);
    try {
      const response = date
        ? await fetch(base + '/api/days/' + date, { method: 'PUT' })
        : await fetch(base + '/api/today');
      if (!response.ok) {
        throw new Error();
      }
      setDay(await response.json());
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    load();
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') {
        load();
      }
    });
    return () => listener.remove();
  }, []);
  return (
    <View style={s.page}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={s.content}
      >
        <View style={s.row}>
          <Text style={s.logo}>Forge</Text>
          {day && <Text style={s.xp}>{day.xp} XP</Text>}
        </View>
        {day && (
          <>
            <Text style={s.label}>
              MISSÃO DO DIA / {day.date.split('-').reverse().join('.')}
            </Text>
            <Text style={s.title}>Estudo de forma</Text>
            <Sketch />
            <View style={s.row}>
              <Text style={s.label}>DESENHO · 10 PÁGINAS</Text>
              <Text style={s.reward}>+{day.reward} XP</Text>
            </View>
            <Text style={s.heading}>Cilindros em perspectiva</Text>
            <Text style={s.body}>
              Desenhe cilindros em diferentes inclinações. Trace o eixo central
              e alinhe as elipses das duas extremidades.
            </Text>
          </>
        )}
        {error && (
          <Text accessibilityRole="alert" style={s.body}>
            Não foi possível confirmar o treino. Verifique a conexão e
            recarregue a missão.
          </Text>
        )}
        {busy ? (
          <ActivityIndicator
            color="#bd481e"
            accessibilityLabel="Atualizando missão"
          />
        ) : day?.done && !error ? (
          <View style={s.success}>
            <Text style={s.confirmed}>✓ Missão concluída</Text>
            <Text style={s.body}>Treino registrado. Volte amanhã!</Text>
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => load(error ? undefined : day?.date)}
            style={({ pressed }) => [s.button, pressed && s.pressed]}
          >
            <Text style={s.action}>
              {error ? 'Tentar novamente' : 'Concluir missão'}
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

const ink = '#192d33',
  rust = '#ad3a16';
const s = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#fbf9f3',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  content: { padding: 24, paddingBottom: 54, gap: 18 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  logo: { color: ink, fontWeight: '900', fontSize: 31, letterSpacing: -1.5 },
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
    marginTop: -10,
  },
  sketch: {
    backgroundColor: '#163844',
    borderRadius: 20,
    height: 190,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    overflow: 'hidden',
    marginBottom: 6,
  },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 1,
    height: 190,
    backgroundColor: '#204752',
  },
  horizontal: { width: '100%', height: 1 },
  cylinder: { width: 78, height: 114 },
  wall: {
    position: 'absolute',
    top: 17,
    borderColor: '#dfede9',
    borderLeftWidth: 2,
    borderRightWidth: 2,
    width: 78,
    height: 80,
  },
  ring: {
    position: 'absolute',
    width: 78,
    height: 78,
    marginTop: -22,
    transform: [{ scaleY: 34 / 78 }],
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#dfede9',
  },
  guide: { opacity: 0.45, borderWidth: 1 },
  axis: {
    position: 'absolute',
    left: 38,
    top: -20,
    width: 2,
    height: 154,
    backgroundColor: '#ff975e',
  },
  heading: {
    fontSize: 23,
    color: ink,
    fontWeight: '700',
    marginTop: -7,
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
