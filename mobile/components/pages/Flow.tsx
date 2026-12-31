import React, { useEffect, useState } from 'react';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { base, type Day, type PracticeChoice } from '../../practice';
import { Card } from '../atoms/Card';
import { ActionButton } from '../atoms/ActionButton';
import { MasteryNote, RPGProgress } from '../molecules/RPGProgress';
import { palette, serif, shared } from '../styles';
import { selectionProps } from '../selectionProps';

type Reference = { name: string; source: string | null };
type Skill = Reference & { id: number; imageUrl: string | null };
type Subject = Reference & {
  id: string;
  description: string | null;
  period: string | null;
  complete: number;
  available: number;
  assessment: string | null;
  assessmentSource: string | null;
  passed: number;
  origins: { name: string; id: string; grade: string }[];
  requires: (Reference & {
    id: string;
    reason: string;
    author: string;
    complete: number;
  })[];
  skills: Skill[];
  activities: (Reference & {
    imageUrl: string | null;
    id: string;
    description: string;
    criterion: string | null;
    practiceAvailable: number;
    reference: string;
    required: number | null;
    skills: Skill[];
    done: number;
  })[];
};
export type Grade = Reference & {
  id: string;
  kind: 'forge' | 'source';
  topic: string;
  topicId: string;
  topicImageUrl: string | null;
  description: string | null;
  institution: string | null;
  country: string | null;
  version: string | null;
  subjects: Subject[];
};

function Citation({ value }: { value?: string | null }) {
  if (!value) return null;
  return (
    <Text selectable style={s.source}>
      {value.split(/(https?:\/\/[^\s]+)/).map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <Text
            key={i}
            accessibilityRole="link"
            style={s.link}
            onPress={() => Linking.openURL(part)}
          >
            Consultar fonte
          </Text>
        ) : (
          part
        ),
      )}
    </Text>
  );
}

export function Flow({
  onOpen,
  day,
  onTalent,
}: {
  onOpen: (mission?: PracticeChoice) => void;
  day?: Day;
  onTalent?: (id: string, topicId: string) => void;
}) {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [gradeId, selectGrade] = useState('');
  const [subjectId, selectSubject] = useState('');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  async function refresh(action?: string) {
    setBusy(true);
    setError('');
    try {
      if (action) {
        const saved = await fetch(base + action, { method: 'PUT' });
        if (!saved.ok)
          throw new Error('Falha ao registrar. Confira os pré-requisitos.');
      }
      const response = await fetch(base + '/api/curricula');
      if (!response.ok) throw new Error('Falha ao carregar as grades.');
      setGrades(await response.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Falha ao consultar a grade.');
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  const grade =
    grades.find(g => g.id === gradeId) ??
    grades.find(g => g.kind === 'forge') ??
    grades[0];
  const rpg = day?.rpg;
  const subject = grade?.subjects.find(item => item.id === subjectId);
  function openGrade(id: string, subjectID = '') {
    selectGrade(id);
    selectSubject(subjectID);
  }
  const wide = useWindowDimensions().width >= 720;
  const stages: { period: string | null; items: Subject[] }[] = [];
  for (const item of grade?.subjects ?? []) {
    const last = stages[stages.length - 1];
    if (last && last.period === item.period) last.items.push(item);
    else stages.push({ period: item.period, items: [item] });
  }
  const subjectPath = '/api/subjects/' + encodeURIComponent(subjectId);
  return (
    <Card>
      <Text style={shared.heading}>{grade?.name ?? 'Grade de estudo'}</Text>
      {busy && <Text style={shared.body}>Carregando…</Text>}
      {!!error && (
        <>
          <Text accessibilityRole="alert" style={shared.body}>
            {error}
          </Text>
          <ActionButton label="Recarregar grade" onPress={() => refresh()} />
        </>
      )}
      {!busy && !error && !grade && (
        <>
          <Text style={shared.body}>Nenhuma grade cadastrada.</Text>
          <ActionButton label="Abrir missão" onPress={() => onOpen()} />
        </>
      )}
      {grade && (
        <>
          <View style={s.options}>
            {grades
              .filter(g => g.kind === 'forge' || g.topic === grade.topic)
              .map(g => (
                <Pressable
                  key={g.id}
                  accessibilityRole="button"
                  {...selectionProps(g.id === grade.id)}
                  onPress={() => openGrade(g.id)}
                  style={[s.option, g.id === grade.id && s.selected]}
                >
                  <Text style={shared.body}>
                    {g.kind === 'forge'
                      ? g.topic + ' · Forge'
                      : g.institution ?? g.name}
                  </Text>
                </Pressable>
              ))}
          </View>
          <View style={s.ranks}>
            <RPGProgress
              label={`Classe · ${grade.topic}`}
              rank={rpg?.classes[grade.topicId]}
            />
            <RPGProgress label="Trilha · Grade" rank={rpg?.grades[grade.id]} />
          </View>
          <Text style={s.caption}>
            {grade.kind === 'forge'
              ? 'Sequência sugerida · selecione um tópico para ver a prática.'
              : 'Selecione uma unidade para consultar a ementa e suas fontes.'}
          </Text>
          <View style={s.map}>
            <View style={[s.spine, wide && s.centerSpine]} />
            {stages.map(({ period, items }) => (
              <View key={items[0].id}>
                {!!period && (
                  <View style={[s.stageRow, wide && s.centerStage]}>
                    <Text style={s.stage}>{period}</Text>
                  </View>
                )}
                {items.map((item, index) => {
                  const left = wide && index % 2 === 0;
                  return (
                    <View
                      key={item.id}
                      style={[
                        s.row,
                        wide && s.wideRow,
                        wide && !left && s.rightRow,
                        left && s.leftRow,
                      ]}
                    >
                      <View style={s.branch} />
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => selectSubject(item.id)}
                        style={({ pressed }) => [
                          s.topic,
                          pressed && shared.pressed,
                        ]}
                      >
                        <Text style={s.title}>{item.name}</Text>
                        {rpg?.trails[item.id] && (
                          <Text style={s.status}>
                            Nível {rpg.trails[item.id].level} ·{' '}
                            {rpg.trails[item.id].title}
                          </Text>
                        )}
                        {!!item.skills.length && (
                          <Text style={s.caption}>
                            {item.skills.map(skill => skill.name).join(' · ')}
                          </Text>
                        )}
                        {grade.kind === 'forge' && (
                          <Text style={s.status}>
                            {item.complete
                              ? '✓ Concluída'
                              : item.available
                              ? 'Disponível'
                              : 'Bloqueada'}
                          </Text>
                        )}
                        {!!item.requires.length && (
                          <Text style={s.caption}>
                            Requer ·{' '}
                            {item.requires.map(r => r.name).join(' + ')}
                          </Text>
                        )}
                      </Pressable>
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
          <Text style={shared.body}>
            {grade.kind === 'forge'
              ? grade.description
              : [grade.name, grade.country, grade.version]
                  .filter(Boolean)
                  .join(' · ')}
          </Text>
          <Citation value={grade.source} />
          {subject && (
            <Modal
              visible
              transparent
              animationType="fade"
              onRequestClose={() => selectSubject('')}
            >
              <View style={s.backdrop}>
                <View style={s.panel} accessibilityViewIsModal>
                  <View style={s.toolbar}>
                    <Text style={s.detailTitle}>{subject.name}</Text>
                    <ActionButton
                      label="Fechar"
                      onPress={() => selectSubject('')}
                    />
                  </View>
                  <ScrollView key={subject.id} contentContainerStyle={s.detail}>
                    {!!error && (
                      <Text accessibilityRole="alert" style={shared.body}>
                        {error}
                      </Text>
                    )}
                    <RPGProgress
                      label="Trilha · Disciplina"
                      rank={rpg?.trails[subject.id]}
                    />
                    {subject.description && (
                      <Text style={shared.body}>{subject.description}</Text>
                    )}
                    {grade.kind === 'source' && (
                      <Citation value={subject.source} />
                    )}
                    {subject.requires.map(r => (
                      <View key={r.id}>
                        <Pressable
                          accessibilityRole="button"
                          style={s.detailAction}
                          onPress={() => selectSubject(r.id)}
                        >
                          <Text style={s.link}>
                            {r.complete ? 'Concluído' : 'Requer'} · {r.name}
                          </Text>
                        </Pressable>
                        <Text style={shared.body}>
                          {r.author} · {r.reason}
                        </Text>
                        <Citation value={r.source} />
                      </View>
                    ))}
                    {subject.origins.map(o => (
                      <Pressable
                        key={o.id}
                        accessibilityRole="button"
                        onPress={() => {
                          const origin = grades.find(g =>
                            g.subjects.some(v => v.id === o.id),
                          );
                          if (origin) openGrade(origin.id, o.id);
                        }}
                      >
                        <Text style={s.link}>
                          Origem · {o.grade} · {o.name}
                        </Text>
                      </Pressable>
                    ))}
                    {subject.skills.map(k => (
                      <View key={k.id ?? k.name}>
                        <Text style={s.title}>{k.name}</Text>
                        <RPGProgress
                          label="Talento"
                          rank={rpg?.talents[k.id]}
                        />
                        <MasteryNote evidence={rpg?.mastery[k.id]} />
                        {rpg?.talents[k.id] && onTalent && (
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={
                              'Abrir constelação de ' + k.name
                            }
                            onPress={() => {
                              selectSubject('');
                              onTalent(String(k.id), grade.topicId);
                            }}
                            style={s.detailAction}
                          >
                            <Text style={s.link}>Ver constelação</Text>
                          </Pressable>
                        )}
                        <Citation value={k.source} />
                      </View>
                    ))}
                    {subject.activities.map(a => (
                      <View key={a.id} style={s.activity}>
                        <Text style={s.title}>{a.name}</Text>
                        <RPGProgress
                          label="Missão"
                          rank={rpg?.missions[a.id]}
                        />
                        <Text style={shared.body}>{a.description}</Text>
                        {a.skills.map(k =>
                          rpg?.talents[k.id] && onTalent ? (
                            <Pressable
                              key={k.id}
                              accessibilityRole="button"
                              onPress={() => {
                                selectSubject('');
                                onTalent(String(k.id), grade.topicId);
                              }}
                              style={s.detailAction}
                            >
                              <Text style={s.link}>Constelação · {k.name}</Text>
                            </Pressable>
                          ) : (
                            <Text key={k.id ?? k.name} style={s.source}>
                              Habilidade · {k.name}
                            </Text>
                          ),
                        )}
                        <Citation value={a.source} />
                        {a.reference !== a.source && (
                          <Citation value={a.reference} />
                        )}
                        {day && (
                          <ActionButton
                            label={
                              day.done
                                ? 'Prática de hoje registrada'
                                : 'Registrar prática'
                            }
                            disabled={
                              busy ||
                              day.done ||
                              (!a.practiceAvailable &&
                                day.schedule?.[day.date]?.id !== a.id)
                            }
                            onPress={() => {
                              selectSubject('');
                              onOpen({
                                id: a.id,
                                title: a.name,
                                instructions: a.description,
                                criterion: a.criterion,
                              });
                            }}
                          />
                        )}
                        {grade.kind === 'forge' && (
                          <>
                            <Text style={shared.body}>
                              {a.required ? 'Obrigatória' : 'Complementar'}
                            </Text>
                            <ActionButton
                              label={
                                a.done
                                  ? 'Atividade concluída'
                                  : 'Concluir atividade'
                              }
                              disabled={busy || !subject.available || !!a.done}
                              onPress={() =>
                                refresh(
                                  subjectPath +
                                    '/exercises/' +
                                    encodeURIComponent(a.id),
                                )
                              }
                            />
                          </>
                        )}
                      </View>
                    ))}
                    {subject.assessment && (
                      <View>
                        <Text style={s.title}>Critério de aprovação</Text>
                        <Text style={shared.body}>{subject.assessment}</Text>
                        <Citation value={subject.assessmentSource} />
                        {grade.kind === 'forge' && (
                          <ActionButton
                            label={
                              subject.passed
                                ? 'Aprovação registrada'
                                : 'Confirmar que atingi o critério'
                            }
                            disabled={
                              busy || !subject.available || !!subject.passed
                            }
                            onPress={() => refresh(subjectPath + '/approval')}
                          />
                        )}
                      </View>
                    )}
                  </ScrollView>
                </View>
              </View>
            </Modal>
          )}
        </>
      )}
    </Card>
  );
}
const s = StyleSheet.create({
  detailAction: {
    minHeight: 44,
    alignSelf: 'flex-start',
    justifyContent: 'center',
  },
  ranks: { gap: 10 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: {
    padding: 10,
    maxWidth: '100%',
    borderWidth: 1,
    borderColor: palette.edge,
    borderRadius: 8,
  },
  selected: { backgroundColor: palette.nightRaised, borderColor: palette.gold },
  map: { position: 'relative', paddingVertical: 8 },
  spine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 8,
    width: 2,
    backgroundColor: palette.edge,
  },
  centerSpine: { left: '50%' },
  stageRow: { alignItems: 'flex-start', paddingVertical: 12 },
  centerStage: { alignItems: 'center' },
  stage: {
    backgroundColor: palette.night,
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    marginLeft: 8,
  },
  wideRow: { width: '50%', marginLeft: 0 },
  rightRow: { alignSelf: 'flex-end' },
  leftRow: { flexDirection: 'row-reverse' },
  branch: { width: 24, height: 2, backgroundColor: palette.edge },
  topic: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: palette.edge,
    borderRadius: 6,
    backgroundColor: palette.paperInset,
    gap: 4,
  },
  caption: { color: palette.muted, lineHeight: 19 },
  status: { color: palette.forest, fontSize: 12, fontWeight: '700' },
  backdrop: {
    flex: 1,
    backgroundColor: '#060410dc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  panel: {
    width: '100%',
    maxWidth: 600,
    maxHeight: '90%',
    backgroundColor: palette.paper,
    borderWidth: 1,
    borderColor: palette.edge,
    padding: 18,
    flexShrink: 1,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 12,
  },
  detailTitle: {
    flex: 1,
    fontFamily: serif,
    fontSize: 20,
    fontWeight: '700',
    color: palette.ink,
  },
  detail: { gap: 12, paddingBottom: 12 },
  title: {
    fontFamily: serif,
    fontSize: 17,
    fontWeight: '600',
    color: palette.ink,
  },
  source: { color: palette.muted, fontSize: 13 },
  link: { color: palette.rust, textDecorationLine: 'underline' },
  activity: { gap: 6, paddingVertical: 8 },
});
