import { Platform, StyleSheet } from 'react-native';

export const palette = {
  canvas: '#0e0c17',
  paper: '#1a1725',
  paperInset: '#242034',
  edge: '#534664',
  ink: '#f2e6db',
  muted: '#c5b6ce',
  rust: '#d28c61',
  forest: '#b2d397',
  night: '#120f1e',
  nightRaised: '#302440',
  nightEdge: '#453957',
  ivory: '#f2e6db',
  dim: '#c5b6ce',
  gold: '#f2c887',
};

export const ink = palette.ink;
export const rust = palette.rust;
export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, serif',
});

export const mono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'ui-monospace, monospace',
});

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
    fontFamily: mono,
    fontSize: 12,
    color: palette.muted,
    letterSpacing: 1.4,
  },
  heading: { fontFamily: serif, fontSize: 25, color: ink, fontWeight: '700' },
  body: { fontSize: 16, color: palette.muted, lineHeight: 24 },
  pressed: { opacity: 0.8 },
});
