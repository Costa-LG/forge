import { palette, serif } from '../styles';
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
import {
  type Day,
  format,
  drawingStudyTime,
  exerciseTitleForDate,
  calendarReward,
  reviewSummary,
} from '../../practice';

export function Calendar({ day, onOpen }: { day: Day; onOpen?: () => void }) {
  const { date: today, history } = day;
  const [selected, setSelected] = useState<string>();
  const viewport = useWindowDimensions();
  const [anchor, setAnchor] = useState({ left: 0, top: 0 });
  const [size, setSize] = useState({ width: 0, height: 0 });
  const position = previewPosition(
    { ...anchor, width: s.day.width, height: s.day.height },
    size,
    viewport,
  );
  const [offset, setOffset] = useState(0);

  const study = selected ? day.schedule?.[selected] : undefined;
  const suggestion = selected ? day.reviewPlan?.[selected] : undefined;
  const feedback = selected ? day.reviews?.[selected] : undefined;
  const selectedTitle = selected
    ? exerciseTitleForDate(day, selected)
    : undefined;
  function rewardBadge(date: string) {
    const label = calendarReward(day, date);
    if (label === undefined) return null;
    return <Text style={[s.reward, s.earned]}>✓ {label}</Text>;
  }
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
          const planned = !!day.schedule?.[date];
          const title = exerciseTitleForDate(day, date);
          const suggested = !!day.reviewPlan?.[date];
          function hover({ nativeEvent }: PointerEvent) {
            if (!title || nativeEvent.pointerType === 'touch') return;
            const { clientX, clientY, offsetX, offsetY } = nativeEvent;
            setAnchor({ left: clientX - offsetX, top: clientY - offsetY });
            setSelected(date);
          }
          const label =
            format(date) +
            (date === today ? ', hoje' : '') +
            (done ? ', treino concluído' : '') +
            (planned ? ', estudo planejado' : '') +
            (suggested ? ', revisão sugerida' : '');
          const number = (
            <Text
              style={[
                s.number,
                date === today && s.current,
                planned && s.planned,
              ]}
            >
              {n}
            </Text>
          );
          const style = [
            s.day,
            date < today && !planned && s.past,
            done && s.done,
            date === today && s.today,
          ];
          return (
            <View key={date} style={[s.cell, selected === date && s.hovered]}>
              {onOpen ? (
                <Pressable
                  accessibilityRole="button"
                  disabled={!title}
                  onPress={() => setSelected(date)}
                  accessibilityLabel={label}
                  style={style}
                >
                  {number}
                  {suggested && <View style={s.suggested} />}
                </Pressable>
              ) : (
                <View
                  accessible
                  accessibilityLabel={label}
                  pointerEvents="box-only"
                  onPointerEnter={hover}
                  onPointerLeave={() => setSelected(undefined)}
                >
                  <View style={style}>
                    {number}
                    {suggested && <View style={s.suggested} />}
                  </View>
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
                        s.training,
                        {
                          width: Math.min(272, viewport.width - 24),
                          left: position.left - anchor.left,
                          top: position.top - anchor.top,
                        },
                      ]}
                    >
                      <Text style={[s.link, s.title]}>{title}</Text>
                      {rewardBadge(date)}
                    </View>
                  )}
                </View>
              )}
            </View>
          );
        })}
      </View>
      {onOpen &&
        Object.keys(day.schedule ?? {}).some(date =>
          date.startsWith(prefix),
        ) && (
          <Text style={s.number}>
            Datas sublinhadas têm estudos planejados.
          </Text>
        )}
      {selected && onOpen && (
        <Modal
          transparent
          animationType="fade"
          onRequestClose={() => setSelected(undefined)}
        >
          <View style={s.backdrop}>
            <View style={s.popup} accessibilityViewIsModal>
              {study && (
                <View style={s.study}>
                  <Text accessibilityRole="header" style={s.title}>
                    {study.title}
                  </Text>
                  <Text style={s.number}>
                    {drawingStudyTime} · {study.minutes} min · horário de
                    Brasília
                  </Text>
                  <Text style={s.number}>{study.instructions}</Text>
                </View>
              )}
              {suggestion && (
                <Text style={s.number}>
                  Revisão sugerida · {suggestion.title}
                </Text>
              )}
              {feedback && (
                <Text style={s.number}>{reviewSummary(feedback)}</Text>
              )}
              {selectedTitle &&
                (selected === today || completed.has(selected)) && (
                  <View style={s.training}>
                    {selected === today ? (
                      <Pressable
                        style={s.link}
                        accessibilityRole="link"
                        onPress={() => {
                          setSelected(undefined);
                          onOpen();
                        }}
                      >
                        <Text style={s.exercise}>
                          {study && study.title === selectedTitle
                            ? 'Abrir missão'
                            : selectedTitle}
                        </Text>
                      </Pressable>
                    ) : (
                      selectedTitle !== study?.title && (
                        <Text style={[s.exercise, s.link]}>
                          {selectedTitle}
                        </Text>
                      )
                    )}
                    {rewardBadge(selected)}
                  </View>
                )}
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
    color: palette.rust,
  },
  title: {
    fontFamily: serif,
    fontWeight: '700',
    fontSize: 17,
    color: palette.ink,
  },
  week: {
    width: '14.2857%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: palette.muted,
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
  number: { color: palette.ink },
  suggested: {
    position: 'absolute',
    top: 1,
    right: 0,
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: palette.gold,
  },
  planned: { textDecorationLine: 'underline', fontWeight: '700' },
  study: { gap: 8 },
  past: { opacity: 0.6 },
  training: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  link: { flexShrink: 1 },
  reward: {
    fontWeight: '700',
    color: palette.rust,
    backgroundColor: palette.paperInset,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    overflow: 'hidden',
  },
  earned: { color: palette.forest, backgroundColor: palette.paperInset },
  done: { borderWidth: 2, borderColor: palette.rust },
  today: { backgroundColor: palette.rust },
  current: { fontWeight: '800', color: palette.canvas },
  backdrop: {
    flex: 1,
    backgroundColor: '#060410d9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  popup: {
    backgroundColor: palette.paper,
    padding: 20,
    borderWidth: 1,
    borderColor: palette.edge,
    gap: 12,
    maxWidth: 400,
    width: '100%',
  },
  exercise: {
    color: palette.rust,
    fontWeight: '700',
    paddingVertical: 8,
  },
  close: { textAlign: 'right', paddingVertical: 8, color: palette.ink },
  hovered: { zIndex: 1 },
  preview: {
    position: 'absolute',
    backgroundColor: palette.paper,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: palette.edge,
  },
});
