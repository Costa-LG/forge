import React, { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Card } from '../atoms/Card';
import { base, type Day, format } from '../../practice';
import { MasteryNote, RPGProgress } from '../molecules/RPGProgress';
import { Constellation } from '../molecules/Constellation';
import { Talents } from '../organisms/Talents';
import { palette, serif, shared } from '../styles';
import { selectionProps } from '../selectionProps';
import type { Grade } from './Flow';

const observatory =
  require('../assets/observatorio.jpg') as React.ComponentProps<
    typeof Image
  >['source'];

export function Profile({
  day,
  focus,
}: {
  day: Day;
  focus?: { id: string; topicId?: string };
}) {
  const { rpg } = day;
  const wide = useWindowDimensions().width >= 960;
  const [topic, setTopic] = useState<string | undefined>(focus?.topicId);
  const [talent, setTalent] = useState(focus?.id);
  const [catalog, setCatalog] = useState<Record<string, Set<string>>>();
  const [catalogError, setCatalogError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [showCharacter, setShowCharacter] = useState(!focus);
  const classes = Object.entries(rpg.classes).sort(([, a], [, b]) =>
    a.name.localeCompare(b.name, 'pt-BR'),
  );
  const hasClasses = classes.length > 0;
  useEffect(() => {
    if (!hasClasses) return;
    const controller = new AbortController();
    async function loadCatalog() {
      try {
        const response = await fetch(base + '/api/curricula', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error();
        const grades: Grade[] = await response.json();
        const topics: Record<string, Set<string>> = Object.create(null);
        for (const grade of grades) {
          const ids = (topics[grade.topicId] ??= new Set());
          for (const subject of grade.subjects) {
            for (const skill of subject.skills) ids.add(String(skill.id));
            for (const activity of subject.activities) {
              for (const skill of activity.skills) ids.add(String(skill.id));
            }
          }
        }
        if (!controller.signal.aborted) setCatalog(topics);
      } catch {
        if (!controller.signal.aborted) setCatalogError(true);
      }
    }
    loadCatalog();
    return () => controller.abort();
  }, [hasClasses, retry]);

  const selectedTopic = topic ?? (focus ? '' : classes[0]?.[0] ?? '');
  const classRank = rpg.classes[selectedTopic];
  const entries = Object.entries(rpg.talents)
    .filter(([id]) => !classRank || catalog?.[selectedTopic]?.has(id))
    .sort(
      ([, a], [, b]) => b.xp - a.xp || a.name.localeCompare(b.name, 'pt-BR'),
    );
  const selected = entries.find(([id]) => id === talent) ?? entries[0];
  // A deep link can show the API rank while the catalog is loading.
  const selectedID = selected?.[0] ?? talent;
  const selectedRank =
    selected?.[1] ?? (selectedID ? rpg.talents[selectedID] : undefined);
  const last = day.history[day.history.length - 1];
  const showDetailFirst = !!focus && !showCharacter;

  function selectTopic(id: string) {
    setTopic(id);
    setTalent(undefined);
  }

  const details = selectedID && selectedRank && (
    <View style={[s.details, wide && !showDetailFirst && s.detailsWide]}>
      <Constellation id={selectedID} rank={selectedRank} />
      {rpg.mastery[selectedID] && (
        <Card>
          <MasteryNote evidence={rpg.mastery[selectedID]} />
        </Card>
      )}
    </View>
  );

  return (
    <View style={s.profile}>
      {showDetailFirst && details}
      {focus && (
        <Pressable
          accessibilityRole="button"
          onPress={() => setShowCharacter(value => !value)}
          style={s.characterToggle}
        >
          <Text style={s.toggleText}>
            {showCharacter
              ? 'Ocultar ficha do personagem'
              : 'Ver ficha do personagem'}
          </Text>
        </Pressable>
      )}
      {showCharacter && (
        <View style={s.character}>
          <View style={s.hero}>
            <Image source={observatory} style={s.art} resizeMode="cover" />
            <View style={[s.heroCopy, !wide && s.heroCompact]}>
              <Text style={s.heroTitle} accessibilityRole="header">
                Personagem
              </Text>
              <RPGProgress rank={rpg.character} dark />
            </View>
          </View>
          <View style={s.stats}>
            {[
              ['Dias de treino', String(day.history.length)],
              [
                'Sequência atual',
                day.streak + (day.streak === 1 ? ' dia' : ' dias'),
              ],
              ['Tempo de prática', day.minutes + ' min'],
              [
                'Último treino',
                last ? format(last) : 'Nenhum treino registrado',
              ],
            ].map(([label, value]) => (
              <View key={label} style={s.stat}>
                <Text style={shared.label}>{label}</Text>
                <Text style={s.statValue}>{value}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
      <View style={[s.atlas, wide && s.wide]}>
        <Card style={wide && s.selector}>
          {hasClasses && (
            <>
              <Text style={shared.heading} accessibilityRole="header">
                Classes
              </Text>
              <View style={s.choices}>
                {classes.map(([id, rank]) => (
                  <Pressable
                    key={id}
                    accessibilityRole="button"
                    accessibilityLabel={'Classe ' + rank.name}
                    {...selectionProps(selectedTopic === id)}
                    onPress={() => selectTopic(id)}
                    style={[s.choice, selectedTopic === id && s.chosen]}
                  >
                    <Text
                      style={[
                        s.choiceName,
                        selectedTopic === id && s.chosenText,
                      ]}
                    >
                      {rank.name}
                    </Text>
                    <Text
                      style={[
                        s.choiceLevel,
                        selectedTopic === id && s.chosenText,
                      ]}
                    >
                      Nv. {rank.level}
                    </Text>
                  </Pressable>
                ))}
              </View>
              {classRank && <RPGProgress rank={classRank} />}
            </>
          )}
          <View style={shared.row}>
            <Text style={shared.heading} accessibilityRole="header">
              Talentos
            </Text>
            {!!classRank && (
              <Pressable
                accessibilityRole="button"
                onPress={() => selectTopic('')}
                style={s.characterToggle}
              >
                <Text style={s.toggleText}>Todos os talentos</Text>
              </Pressable>
            )}
          </View>
          {classRank && !catalog ? (
            catalogError ? (
              <>
                <Text accessibilityRole="alert" style={shared.body}>
                  Falha ao carregar talentos da classe.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setCatalogError(false);
                    setRetry(value => value + 1);
                  }}
                  style={s.characterToggle}
                >
                  <Text style={s.toggleText}>Tentar novamente</Text>
                </Pressable>
              </>
            ) : (
              <Text accessibilityLiveRegion="polite" style={shared.body}>
                Carregando talentos…
              </Text>
            )
          ) : entries.length ? (
            <ScrollView
              style={s.list}
              nestedScrollEnabled
              indicatorStyle="black"
            >
              <Talents
                entries={entries}
                compact={!wide}
                selected={selected?.[0]}
                onSelect={setTalent}
              />
            </ScrollView>
          ) : (
            <Text style={shared.body}>
              {classRank
                ? 'Nenhum talento vinculado a esta classe.'
                : 'Nenhum talento cadastrado.'}
            </Text>
          )}
        </Card>
        {!showDetailFirst && details}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  profile: { gap: 18 },
  character: { borderWidth: 1, borderColor: palette.edge },
  hero: {
    minHeight: 202,
    backgroundColor: palette.night,
    justifyContent: 'center',
    padding: 15,
    overflow: 'hidden',
  },
  art: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.86,
  },
  heroCopy: {
    alignSelf: 'flex-start',
    width: '100%',
    maxWidth: 330,
    padding: 15,
    backgroundColor: '#191f1bea',
    borderLeftWidth: 2,
    borderLeftColor: palette.gold,
    gap: 10,
  },
  heroCompact: { maxWidth: 245 },
  heroTitle: {
    fontFamily: serif,
    fontSize: 31,
    color: palette.ivory,
    fontWeight: '700',
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 4,
    backgroundColor: palette.paper,
  },
  stat: { flexGrow: 1, flexBasis: 128, padding: 8, gap: 3 },
  statValue: { color: palette.ink, fontFamily: serif, fontSize: 19 },
  atlas: { gap: 14 },
  wide: { flexDirection: 'row', alignItems: 'flex-start' },
  selector: { width: '40%', maxWidth: 390 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  choice: {
    padding: 9,
    minHeight: 44,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: palette.edge,
  },
  chosen: { backgroundColor: palette.night, borderColor: palette.night },
  chosenText: { color: palette.ivory },
  choiceName: { fontWeight: '700', color: palette.rust },
  choiceLevel: { color: palette.rust, fontSize: 12 },
  characterToggle: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  toggleText: {
    color: palette.rust,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
  details: { gap: 10, minWidth: 0 },
  detailsWide: { flex: 1 },
  list: { maxHeight: 242 },
});
