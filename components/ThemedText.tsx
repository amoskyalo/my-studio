import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTextProps = TextProps & {
    lightColor?: string;
    darkColor?: string;
    type?: 'title' | 'subtitle' | 'link' | 'caption' | 'body1' | 'body2' | 'subtitle2';
};

export function ThemedText({ style, lightColor, darkColor, type = 'body2', ...rest }: ThemedTextProps) {
    const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

    return (
        <Text
            style={[
                { color },
                type === 'title' ? styles.title : undefined,
                type === 'subtitle' ? styles.subtitle : undefined,
                type === 'subtitle2' ? styles.subtitle2 : undefined,
                type === 'link' ? styles.link : undefined,
                type === 'body1' ? styles.body1 : undefined,
                type === 'body2' ? styles.body2 : undefined,
                style,
            ]}
            {...rest}
        />
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        lineHeight: 32,
    },
    subtitle: {
        fontSize: 22,
        fontWeight: 'bold',
        lineHeight: 20,
    },
    subtitle2: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    body1: {
        fontSize: 16,
        lineHeight: 24,
    },
    body2: {
        fontSize: 14,
        lineHeight: 20,
    },
    caption: {
        fontSize: 12,
        lineHeight: 16,
    },
    link: {
        lineHeight: 30,
        fontSize: 14,
        color: '#2196F3',
    },
});
