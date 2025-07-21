/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#ed6c02';
const tintColorDark = '#ed6c02';

export const buttonColors = {
    primary: {
        main: '#1976d2',
        light: '#42a5f5',
        dark: '#1565c0',
    },
    secondary: {
        main: '#ed6c02',
        light: '#ff9800',
        dark: '#e65100',
    },
};

export const Colors = {
    light: {
        text: '#11181C',
        background: '#fff',
        tint: tintColorLight,
        icon: '#687076',
        tabIconDefault: '#687076',
        tabIconSelected: tintColorLight,
        divider: 'rgba(0, 0, 0, 0.2)',
        textDisabledColor: 'rgba(0, 0, 0, 0.5)',
    },
    dark: {
        text: '#ECEDEE',
        background: '#151718',
        tint: tintColorDark,
        icon: '#9BA1A6',
        tabIconDefault: '#9BA1A6',
        tabIconSelected: tintColorDark,
        divider: 'rgba(255, 255, 255, 0.2)',
        textDisabledColor: 'rgba(255, 255, 255, 0.5)',
    },
};
