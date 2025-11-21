import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type MaterialIconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type FontAwesome5IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof FontAwesome5>['name']>;
type IconSymbolName = keyof typeof MATERIAL_MAPPING | keyof typeof FONTAWESOME5_MAPPING;

const MATERIAL_MAPPING = {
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
    'square.and.arrow.up': 'ios-share',
    'chevron.down': 'keyboard-arrow-down',
    'arrow.left': 'keyboard-backspace',
    'eye.slash': 'visibility-off',
    'exclamationmark.circle': 'error-outline',
    'checkmark.circle': 'check-circle-outline',
    'person.3.fill': 'people',
    xmark: 'close',
    tag: 'sell',
    gear: 'settings',
    plus: 'add',
    heart: 'favorite-outline',
    ellipsis: 'more-horiz',
    calendar: 'calendar-today',
    eye: 'visibility',
    magnifyingglass: 'search',
    bookmark: 'bookmark-outline',
} as MaterialIconMapping;

const FONTAWESOME5_MAPPING = {
    'message.fill': 'comment',
    'message.badge': 'comment-dots',
} as FontAwesome5IconMapping;

export function IconSymbol({
    name,
    size = 24,
    color,
    style,
    iconLibrary = 'material',
}: Readonly<{
    name: IconSymbolName;
    size?: number;
    color: string | OpaqueColorValue;
    style?: StyleProp<TextStyle>;
    weight?: SymbolWeight;
    iconLibrary?: 'material' | 'fontawesome5';
}>) {
    if (iconLibrary === 'fontawesome5') {
        const fontAwesomeIconName = FONTAWESOME5_MAPPING[name as keyof typeof FONTAWESOME5_MAPPING];
        if (fontAwesomeIconName) {
            return <FontAwesome5 color={color} size={size} name={fontAwesomeIconName} style={style} />;
        }
    }

    const materialIconName = MATERIAL_MAPPING[name as keyof typeof MATERIAL_MAPPING];
    return <MaterialIcons color={color} size={size} name={materialIconName} style={style} />;
}
