import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { format, type Day } from '../../practice';
import { classArt } from '../art';
import { Card } from '../atoms/Card';
import { MasteryNote, RPGProgress } from '../molecules/RPGProgress';
import { Constellation } from '../molecules/Constellation';
import { type AtlasEntry, Talents } from '../organisms/Talents';
import { selectionProps } from '../selectionProps';
import { mono, palette, serif, shared } from '../styles';

export function Profile({
  day,
  focus,
}: {
  day: Day;
  focus?: { id: string; topicId?: string };
}) {
  const { rpg } = day;
  const [topic, setTopic] = useState(focus?.topicId ?? '');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(focus ? 'Talento:' + focus.id : '');
  const topics = Object.entries(rpg.classes).sort(([, a], [, b]) =>
    a.name.localeCompare(b.name, 'pt-BR'),
  );
  const classRank = rpg.classes[topic];
  const linked = new Set(rpg.atlas?.classes[topic]);
  const search = query.trim().toLocaleLowerCase('pt-BR');
  function matches(entry: AtlasEntry) {
    return entry.rank.name.toLocaleLowerCase('pt-BR').includes(search);
  }
  const allTalents: AtlasEntry[] = Object.entries(rpg.talents)
    .sort(
      ([, a], [, b]) => b.xp - a.xp || a.name.localeCompare(b.name, 'pt-BR'),
    )
    .map(([id, rank]) => ({
      id,
      rank,
      kind: 'Talento',
      branches: rpg.atlas?.talents[id] ?? [],
    }));
  const allTrails: AtlasEntry[] = Object.entries(rpg.atlas?.trails ?? {})
    .filter(([id]) => rpg.trails[id])
    .map<AtlasEntry>(([id, trail]) => ({
      id,
      rank: rpg.trails[id],
      kind: 'Trilha',
      branches: trail.branches,
    }))
    .sort((a, b) => a.rank.name.localeCompare(b.rank.name, 'pt-BR'));
  const talents = allTalents.filter(
    entry => (!classRank || linked.has(entry.id)) && matches(entry),
  );
  const trails = allTrails.filter(
    entry =>
      (!classRank || rpg.atlas?.trails[entry.id].topicId === topic) &&
      matches(entry),
  );
  const detail = [...allTalents, ...allTrails].find(
    entry => entry.kind + ':' + entry.id === open,
  );
  function chart(entry: AtlasEntry) {
    return (
      <Constellation
        key={entry.kind + ':' + entry.id}
        id={entry.id}
        rank={entry.rank}
        branches={entry.branches
          .map(branch => ({
            ...branch,
            name: rpg.missions[branch.id]?.name ?? branch.id,
          }))
          .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))}
      />
    );
  }
  function select(entry: AtlasEntry) {
    setOpen(entry.kind + ':' + entry.id);
  }
  function changeClass(id: string) {
    setTopic(id);
    setQuery('');
  }
  const last = day.history[day.history.length - 1];

  return (
    <View style={s.profile}>
      <Card>
        <View style={shared.row}>
          <Text style={shared.heading} accessibilityRole="header">
            Personagem
          </Text>
          <Text style={s.rank}>
            {rpg.character.title.toLocaleUpperCase('pt-BR')}
          </Text>
        </View>
        <RPGProgress rank={rpg.character} />
        <View style={s.stats}>
          {[
            ['Dias de treino', String(day.history.length)],
            [
              'Sequência atual',
              day.streak + (day.streak === 1 ? ' dia' : ' dias'),
            ],
            ['Tempo de prática', day.minutes + ' min'],
            ['Último treino', last ? format(last) : 'Nenhum treino registrado'],
          ].map(([label, value]) => (
            <View key={label} style={s.stat}>
              <Text style={shared.label}>{label}</Text>
              <Text style={s.statValue}>{value}</Text>
            </View>
          ))}
        </View>
      </Card>
      {topics.length > 0 && (
        <View style={s.section}>
          <Text style={shared.heading} accessibilityRole="header">
            Classes
          </Text>
          <View style={s.classes}>
            {topics.map(([id, rank]) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityLabel={'Classe ' + rank.name}
                {...selectionProps(topic === id)}
                onPress={() => changeClass(id)}
                style={({ pressed }) => [
                  s.portrait,
                  topic === id && s.portraitSelected,
                  pressed && shared.pressed,
                ]}
              >
                <Image
                  source={classArt(id)}
                  accessibilityIgnoresInvertColors
                  style={s.art}
                  resizeMode="cover"
                />
                <View style={s.classSign}>
                  <Text style={s.className}>{rank.name}</Text>
                  <Text style={s.rank}>
                    NÍVEL {rank.level} · {rank.title}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
          {classRank && (
            <Card>
              <RPGProgress
                label={'Classe · ' + classRank.name}
                rank={classRank}
              />
            </Card>
          )}
        </View>
      )}
      <Card>
        <View style={shared.row}>
          <Text style={shared.heading} accessibilityRole="header">
            {classRank
              ? 'Constelações · ' + classRank.name
              : 'Constelação universal'}
          </Text>
          {classRank && (
            <Pressable
              accessibilityRole="button"
              onPress={() => changeClass('')}
              style={s.returnButton}
            >
              <Text style={s.returnText}>Constelação universal</Text>
            </Pressable>
          )}
        </View>
        <TextInput
          accessibilityLabel="Buscar constelações"
          placeholder="Buscar habilidade ou trilha"
          placeholderTextColor={palette.dim}
          value={query}
          onChangeText={setQuery}
          style={s.search}
        />
        {talents.length > 0 && (
          <View style={s.section}>
            <Text style={shared.label}>HABILIDADES</Text>
            <Talents entries={talents} onSelect={select} />
          </View>
        )}
        {trails.length > 0 && (
          <View style={s.section}>
            <Text style={shared.label}>TRILHAS</Text>
            <Talents entries={trails} onSelect={select} />
          </View>
        )}
        {!talents.length && !trails.length && (
          <Text style={shared.body}>
            {search
              ? 'Nenhuma constelação encontrada.'
              : classRank
              ? 'Nenhum talento vinculado a esta classe.'
              : 'Nenhum talento cadastrado.'}
          </Text>
        )}
      </Card>
      {detail && (
        <Modal transparent onRequestClose={() => setOpen('')}>
          <View style={s.backdrop}>
            <View style={s.dialog} accessibilityViewIsModal>
              <View style={[shared.row, s.dialogBar]}>
                <Text style={shared.label}>
                  CONSTELAÇÃO · {detail.kind.toLocaleUpperCase('pt-BR')}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setOpen('')}
                  style={s.returnButton}
                >
                  <Text style={s.returnText}>Fechar constelação</Text>
                </Pressable>
              </View>
              <ScrollView contentContainerStyle={s.dialogContent}>
                {chart(detail)}
                {detail.kind === 'Talento' && rpg.mastery[detail.id] && (
                  <Card>
                    <MasteryNote evidence={rpg.mastery[detail.id]} />
                  </Card>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  profile: { gap: 17 },
  section: { gap: 10 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  stat: {
    flexGrow: 1,
    flexBasis: 124,
    padding: 10,
    gap: 3,
    backgroundColor: palette.paperInset,
    borderTopWidth: 1,
    borderColor: palette.edge,
  },
  statValue: { color: palette.ink, fontFamily: mono, fontSize: 14 },
  classes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  portrait: {
    flexGrow: 1,
    flexBasis: 135,
    minWidth: 0,
    borderWidth: 2,
    borderColor: palette.edge,
    backgroundColor: palette.night,
  },
  portraitSelected: { borderColor: palette.gold },
  art: { height: 120, width: '100%', opacity: 0.9 },
  classSign: {
    padding: 10,
    gap: 4,
    borderTopWidth: 1,
    borderColor: palette.nightEdge,
  },
  className: {
    color: palette.ink,
    fontFamily: serif,
    fontWeight: '700',
    fontSize: 22,
  },
  rank: {
    color: palette.gold,
    fontFamily: mono,
    fontSize: 11,
    fontWeight: '700',
  },
  returnButton: {
    minHeight: 44,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  returnText: {
    color: palette.gold,
    textDecorationLine: 'underline',
    fontWeight: '700',
  },
  search: {
    minHeight: 44,
    padding: 10,
    color: palette.ink,
    borderColor: palette.edge,
    borderWidth: 1,
    backgroundColor: palette.canvas,
  },
  backdrop: {
    flex: 1,
    backgroundColor: '#060410dc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  dialog: {
    width: '100%',
    maxWidth: 740,
    maxHeight: '95%',
    flexShrink: 1,
    borderWidth: 2,
    borderColor: palette.edge,
    backgroundColor: palette.canvas,
  },
  dialogBar: { paddingHorizontal: 12, backgroundColor: palette.paperInset },
  dialogContent: { gap: 10, padding: 10 },
});
