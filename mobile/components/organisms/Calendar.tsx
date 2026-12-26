import React, { useState } from 'react';
import {
  type PointerEvent,
  useWindowDimensions,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { previewPosition } from '../previewPosition';
import { type Day, format, path, calendarReward } from '../../practice';

export function Calendar({ day, onOpen }: { day: Day; onOpen?: () => void }) {
  const { date: today, history } = day;
  const [selected, setSelected] = useState<string>();
  const viewport = useWindowDimensions();
  const [pointer, setPointer] = useState({
    clientX: 0,
    clientY: 0,
    offsetX: 0,
    offsetY: 0,
  });
  const [size, setSize] = useState({ width: 0, height: 0 });
  const position = previewPosition(
    pointer.clientX,
    pointer.clientY,
    size,
    viewport,
  );
  const [offset, setOffset] = useState(0);
  const reward = calendarReward(day, selected);
  const badge = (
    <Text style={[s.reward, reward.earned && s.earned]}>
      {reward.earned ? '✓ ' : ''}
      {reward.label}
    </Text>
  );
  const [year, month] = today.split('-').map(Number);
  const first = new Date(year, month - 1 + offset, 1);
  const prefix =
    first.getFullYear() + '-' + String(first.getMonth() + 1).padStart(2, '0');
  const count = new Date(year, month + offset, 0).getDate();
  const completed = new Set(history);
  const monthLabel = first.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });
  return (
    <View style={s.calendar}>
      <View style={s.row}>
        <Pressable
          accessibilityLabel="Mês anterior"
          accessibilityRole="button"
          onPress={() => setOffset(offset - 1)}
        >
          <Text style={s.arrow}>‹</Text>
        </Pressable>
        <Text style={s.title}>
          {monthLabel[0].toUpperCase() + monthLabel.slice(1)}
        </Text>
        <Pressable
          accessibilityLabel="Próximo mês"
          accessibilityRole="button"
          onPress={() => setOffset(offset + 1)}
        >
          <Text style={s.arrow}>›</Text>
        </Pressable>
      </View>
      <View style={s.row}>
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((name, i) => (
          <Text key={i} style={s.week}>
            {name}
          </Text>
        ))}
        {Array.from({ length: first.getDay() + count }, (_, i) => {
          const n = i - first.getDay() + 1;
          if (n < 1) return <View key={i} style={s.cell} />;
          const date = prefix + '-' + String(n).padStart(2, '0');
          const done = completed.has(date);
          const missed = date < today && !done;
          function hover({ nativeEvent }: PointerEvent) {
            if (missed || nativeEvent.pointerType === 'touch') return;
            const { clientX, clientY, offsetX, offsetY } = nativeEvent;
            setPointer({ clientX, clientY, offsetX, offsetY });
            setSelected(date);
          }
          const label =
            format(date) +
            (date === today ? ', hoje' : '') +
            (done ? ', treino concluído' : '');
          const number = (
            <Text style={[s.number, date === today && s.current]}>{n}</Text>
          );
          const style = [
            s.day,
            date < today && s.past,
            done && s.done,
            date === today && s.today,
          ];
          return (
            <View key={date} style={[s.cell, selected === date && s.hovered]}>
              {onOpen ? (
                <Pressable
                  accessibilityRole="button"
                  disabled={missed}
                  onPress={() => setSelected(date)}
                  accessibilityLabel={label}
                  style={style}
                >
                  {number}
                </Pressable>
              ) : (
                <View
                  accessible
                  accessibilityLabel={label}
                  pointerEvents="box-only"
                  onPointerEnter={hover}
                  onPointerMove={hover}
                  onPointerLeave={() => setSelected(undefined)}
                >
                  <View style={style}>{number}</View>
                  {selected === date && (
                    <View
                      testID="day-preview"
                      pointerEvents="none"
                      onLayout={({ nativeEvent: { layout } }) => {
                        if (
                          layout.width !== size.width ||
                          layout.height !== size.height
                        )
                          setSize(layout);
                      }}
                      style={[
                        s.preview,
                        {
                          width: Math.min(272, viewport.width - 24),
                          left:
                            pointer.offsetX + position.left - pointer.clientX,
                          top: pointer.offsetY + position.top - pointer.clientY,
                        },
                      ]}
                    >
                      <Text style={s.title}>{format(date)}</Text>
                      <View style={s.training}>
                        <Text style={[s.link, s.title]}>{path[2]}</Text>
                        {badge}
                      </View>
                    </View>
                  )}
                </View>
              )}
            </View>
          );
        })}
      </View>
      {selected && onOpen && (
        <Modal
          transparent
          animationType="fade"
          onRequestClose={() => setSelected(undefined)}
        >
          <View style={s.backdrop}>
            <View style={s.popup} accessibilityViewIsModal>
              <Text style={s.title}>{format(selected)}</Text>
              <View style={s.training}>
                <Pressable
                  style={s.link}
                  accessibilityRole="link"
                  onPress={() => {
                    setSelected(undefined);
                    onOpen();
                  }}
                >
                  <Text style={s.exercise}>{path[2]}</Text>
                </Pressable>
                {badge}
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => setSelected(undefined)}
              >
                <Text style={s.close}>Fechar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  calendar: { gap: 16 },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrow: {
    fontSize: 27,
    width: 36,
    lineHeight: 40,
    textAlign: 'center',
    color: '#ad3a16',
  },
  title: { fontWeight: '700', fontSize: 17, color: '#192d33' },
  week: {
    width: '14.2857%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: '#637274',
    marginBottom: 8,
  },
  cell: { width: '14.2857%', alignItems: 'center', paddingVertical: 4 },
  day: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  number: { color: '#192d33' },
  past: { opacity: 0.6 },
  training: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  link: { flexShrink: 1 },
  reward: {
    fontWeight: '700',
    color: '#a33816',
    backgroundColor: '#fce6d7',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    overflow: 'hidden',
  },
  earned: { color: '#167348', backgroundColor: '#dcfce7' },
  done: { borderWidth: 2, borderColor: '#ad3a16' },
  today: { backgroundColor: '#ad3a16' },
  current: { fontWeight: '800', color: 'white' },
  backdrop: {
    flex: 1,
    backgroundColor: '#192d3366',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  popup: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    gap: 12,
    maxWidth: 400,
    width: '100%',
  },
  exercise: {
    color: '#ad3a16',
    fontWeight: '700',
    paddingVertical: 8,
  },
  close: { textAlign: 'right', paddingVertical: 8, color: '#192d33' },
  hovered: { zIndex: 1 },
  preview: {
    position: 'absolute',
    backgroundColor: 'white',
    padding: 12,
    gap: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e6e2da',
  },
});
