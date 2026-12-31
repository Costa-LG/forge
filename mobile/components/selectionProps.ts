import { Platform } from 'react-native';

export function selectionProps(selected: boolean) {
  return Platform.OS === 'web'
    ? { 'aria-pressed': selected }
    : { accessibilityState: { selected } };
}
