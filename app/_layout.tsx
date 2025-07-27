import { SessionProvider } from '@/context/authcontext';
import { RootNavigator } from '@/controllers/rootnavigator';
import { SplashScreenController } from '@/controllers/splash';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [loaded] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    if (!loaded) {
        return null;
    }

    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <SessionProvider>
                <SplashScreenController />
                <RootNavigator />
            </SessionProvider>
            <StatusBar style="auto" />
        </ThemeProvider>
    );
}
