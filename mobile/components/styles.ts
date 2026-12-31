import { Platform, StyleSheet } from 'react-native';

export const palette = {
  canvas: '#e0d6bf',
  paper: '#f2ead7',
  paperInset: '#e9dfc7',
  edge: '#ab9b79',
  ink: '#25271f',
  muted: '#555344',
  rust: '#74412c',
  forest: '#3c4a37',
  night: '#191f1b',
  nightRaised: '#2b342b',
  nightEdge: '#536050',
  ivory: '#f1e6ca',
  dim: '#bdbaa2',
  gold: '#e8b66e',
};

export const ink = palette.ink;
export const rust = palette.rust;
export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, serif',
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
    fontSize: 12,
    color: palette.muted,
    letterSpacing: 1.4,
  },
  heading: { fontFamily: serif, fontSize: 25, color: ink, fontWeight: '700' },
  body: { fontSize: 16, color: palette.muted, lineHeight: 24 },
  pressed: { opacity: 0.8 },
});
