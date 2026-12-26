import { StyleSheet } from 'react-native';
export const ink = '#192d33',
  rust = '#ad3a16';
export const shared = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  label: {
    fontWeight: '700',
    fontSize: 12,
    color: '#526469',
    letterSpacing: 1.3,
  },
  heading: {
    fontSize: 23,
    color: ink,
    fontWeight: '700',

    letterSpacing: -0.5,
  },
  body: { fontSize: 17, color: '#435658', lineHeight: 25 },
  pressed: { opacity: 0.8 },
});
