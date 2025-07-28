import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
    'house.fill': 'home',
    'paperplane.fill': 'send',
    'chevron.left.forwardslash.chevron.right': 'code',
    'chevron.right': 'chevron-right',
    'plus.square.fill': 'add',
    'message.fill': 'message',
    'person.fill': 'person',
    'newspaper.fill': 'newspaper',
    'bell.fill': 'notifications',
    'person.2': 'people-outline',
    'square.and.arrow.up': 'square',
    'chevron.down': 'keyboard-arrow-down',
    'arrow.left': 'keyboard-backspace',
    'eye.slash': 'visibility-off',
    'exclamationmark.circle': 'error-outline',
    'checkmark.circle': 'check-circle-outline',
    tag: 'sell',
    gear: 'settings',
    plus: 'add',
    heart: 'favorite-outline',
    ellipsis: 'more-horiz',
    calendar: 'calendar-today',
    eye: 'visibility',
    magnifyingglass: 'search',
} as IconMapping;

export function IconSymbol({
    name,
    size = 24,
    color,
    style,
}: Readonly<{
    name: IconSymbolName;
    size?: number;
    color: string | OpaqueColorValue;
    style?: StyleProp<TextStyle>;
    weight?: SymbolWeight;
}>) {
    return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
