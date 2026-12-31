import type { ImageSourcePropType } from 'react-native';
import type { Section } from '../practice';

export const sky = require('./assets/ceu.jpg') as ImageSourcePropType;
export const atelier = require('./assets/atelier.jpg') as ImageSourcePropType;
export const archive = require('./assets/arquivo.jpg') as ImageSourcePropType;
export const brush = require('./assets/pincel.png') as ImageSourcePropType;

const portraits = new Map([
  ['desenho', atelier],
  ['linguas', archive],
]);

export function classArt(id: string) {
  return portraits.get(id) ?? sky;
}

export function sectionArt(section: Section) {
  switch (section) {
    case 'Hoje':
      return atelier;
    case 'Configurações':
      return archive;
    default:
      return sky;
  }
}
