import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { brush } from '../art';
import { palette } from '../styles';

export function PixelBrush() {
  return (
    <View pointerEvents="none" aria-hidden style={StyleSheet.absoluteFill}>
      <Image source={brush} style={s.texture} resizeMode="cover" />
      <View style={s.corner} />
    </View>
  );
}

const s = StyleSheet.create({
  texture: { width: '100%', height: '100%', opacity: 0.42 },
  corner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 12,
    height: 12,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: palette.rust,
  },
});
