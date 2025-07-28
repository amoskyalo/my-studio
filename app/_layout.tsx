import { SnackbarContainer } from '@/components/SnackBar';
import ApolloClientProvider from '@/context/apollocontext';
import { SessionProvider } from '@/context/authcontext';
import { RootNavigator } from '@/controllers/rootnavigator';
import { SplashScreenController } from '@/controllers/splash';
import { useColorScheme } from '@/hooks/useColorScheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [loaded] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    if (!loaded) {
        return null;
    }

    return (
        <ApolloClientProvider>
            <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                <SessionProvider>
                    <SplashScreenController />
                    <RootNavigator />
                </SessionProvider>
                <StatusBar style="auto" />
                <SnackbarContainer />
            </ThemeProvider>
        </ApolloClientProvider>
    );
}
