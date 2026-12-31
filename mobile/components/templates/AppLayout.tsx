import React from 'react';
import {
  View,
  Image,
  Text,
  ScrollView,
  StatusBar,
  Platform,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { sectionArt } from '../art';
import { PixelBrush } from '../atoms/PixelBrush';
import { Navigation } from '../organisms/Navigation';
import type { Section } from '../../practice';
import { formatXP } from '../../practice';
import { shared, palette, serif, mono, ink } from '../styles';

export function AppLayout({
  section,
  go,
  xp,
  children,
  menu,
  onToggle,
}: React.PropsWithChildren<{
  section: Section;
  go: (target: Section) => void;
  xp?: number;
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
        key={section}
        contentContainerStyle={[s.content, wide && s.roomy]}
      >
        <View style={[shared.row, s.banner]}>
          <Image
            source={sectionArt(section)}
            style={s.background}
            resizeMode="cover"
          />
          <PixelBrush />
          <Text style={s.title} accessibilityRole="header">
            {section}
          </Text>
          {xp !== undefined && <Text style={s.xp}>{formatXP(xp)} XP</Text>}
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
    backgroundColor: palette.canvas,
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
  banner: {
    minHeight: 135,
    backgroundColor: palette.canvas,
    borderColor: palette.edge,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 14,
  },
  background: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.65,
  },
  xp: {
    color: palette.gold,
    fontSize: 14,
    fontFamily: mono,
    fontWeight: '800',
    backgroundColor: palette.paper,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: palette.edge,
  },
  title: {
    fontFamily: serif,
    fontSize: 36,
    fontWeight: '800',
    color: ink,
    letterSpacing: -0.4,
  },
});
