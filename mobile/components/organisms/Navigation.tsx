import React from 'react';
import { View, Text, Pressable, Platform, StyleSheet } from 'react-native';
import { sections, type Section } from '../../practice';
import { shared } from '../styles';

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
          accessibilityState={{ selected: title === section }}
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
  logo: {
    paddingLeft: 10,
    color: 'white',
    fontWeight: '900',
    fontSize: 31,
    letterSpacing: -1.5,
  },
});
