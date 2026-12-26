import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  Platform,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { Navigation } from '../organisms/Navigation';
import type { Section } from '../../practice';
import { shared, rust, ink } from '../styles';

export function AppLayout({
  section,
  go,
  xp,
  scroll,
  children,
  menu,
  onToggle,
}: React.PropsWithChildren<{
  section: Section;
  go: (target: Section) => void;
  xp?: number;
  scroll: React.Ref<ScrollView>;
  menu: boolean;
  onToggle: () => void;
}>) {
  const { width } = useWindowDimensions();
  const wide = width >= 800;
  return (
    <View style={[s.page, wide && s.desktop]}>
      <StatusBar barStyle="light-content" />
      <Navigation
        section={section}
        go={go}
        wide={wide}
        menu={menu}
        onToggle={onToggle}
      />
      <ScrollView
        ref={scroll}
        key={section}
        contentContainerStyle={[s.content, wide && s.roomy]}
      >
        <View style={shared.row}>
          <Text style={s.title}>{section}</Text>
          {xp !== undefined && <Text style={s.xp}>{xp} XP</Text>}
        </View>
        {children}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  desktop: { flexDirection: 'row' },
  roomy: { padding: 42, gap: 32 },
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
  xp: {
    color: rust,
    fontSize: 15,
    fontWeight: '800',
    backgroundColor: '#fce6d7',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 22,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: ink,
    letterSpacing: -1.2,
  },
});
