import React from 'react';
import { View, Text, Pressable, Platform, StyleSheet } from 'react-native';
import { sections, type Section } from '../../practice';
import { palette, serif, shared, mono } from '../styles';
import { selectionProps } from '../selectionProps';

export function Navigation({
  section,
  wide,
  menu,
  onToggle,
  go,
}: {
  section: Section;
  wide: boolean;
  menu: boolean;
  onToggle: () => void;
  go: (target: Section) => void;
}) {
  const links = (
    <View style={s.links}>
      {sections.map((title, i) => (
        <Pressable
          key={title}
          accessibilityRole="button"
          accessibilityLabel={title}
          {...selectionProps(title === section)}
          style={({ pressed }) => [
            s.link,
            section === title && s.active,
            pressed && shared.pressed,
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
    <View style={[s.sidebar, wide && s.rail]}>
      <View style={shared.row}>
        <Text style={s.logo}>
          Forge<Text style={s.dot}>.</Text>
        </Text>
        {!wide && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={menu ? 'Fechar menu' : 'Abrir menu'}
            onPress={onToggle}
          >
            <Text style={s.menu}>{menu ? '×' : '☰'}</Text>
          </Pressable>
        )}
      </View>
      {(wide || menu) && links}
    </View>
  );
}

const s = StyleSheet.create({
  sidebar: {
    backgroundColor: palette.night,
    padding: 18,
    paddingTop: Platform.OS === 'ios' ? 56 : 18,
  },
  rail: {
    width: 218,
    paddingTop: 36,
    borderRightWidth: 1,
    borderRightColor: palette.nightEdge,
  },
  menu: {
    color: palette.gold,
    fontSize: 26,
    minWidth: 44,
    textAlign: 'center',
  },
  links: { gap: 6, marginTop: 24 },
  link: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    padding: 13,
    borderWidth: 1,
    borderColor: palette.nightEdge,
    borderLeftWidth: 2,
    borderLeftColor: 'transparent',
  },
  linkText: {
    color: palette.dim,
    fontWeight: '600',
    fontSize: 14,
    fontFamily: mono,
  },
  icon: { fontSize: 21, color: palette.dim, width: 24, textAlign: 'center' },
  light: { color: 'white' },
  active: {
    backgroundColor: palette.nightRaised,
    borderLeftColor: palette.gold,
  },
  dot: { color: palette.gold },
  logo: {
    paddingLeft: 10,
    color: 'white',
    fontWeight: '700',
    fontFamily: serif,
    fontSize: 31,
    letterSpacing: -0.4,
  },
});
