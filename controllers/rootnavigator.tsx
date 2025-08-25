import { IconSymbol } from '@/components/ui/IconSymbol';
import { useSession } from '@/context/authcontext';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export function RootNavigator() {
    const { session } = useSession();
    const color = useThemeColor({}, 'text');
    const backgroundColor = useThemeColor({}, 'background');

    return (
        <Stack>
            <Stack.Protected guard={Boolean(session)}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="details/[id]"
                    options={{
                        headerTitleStyle: {
                            color: Platform.OS === 'ios' ? 'transparent' : color,
                        },
                        headerStyle: {
                            backgroundColor: backgroundColor,
                        },
                        headerBackTitle: 'Back',
                        headerShadowVisible: false,
                        headerRight: () => (
                            <IconSymbol
                                name="square.and.arrow.up"
                                size={Platform.OS === 'ios' ? 28 : 24}
                                color={color}
                            />
                        ),
                    }}
                />
            </Stack.Protected>

            <Stack.Protected guard={!session}>
                <Stack.Screen name="auth/login" options={{ headerShown: false }} />
                <Stack.Screen name="auth/sign-up" options={{ headerShown: false }} />
                <Stack.Screen name="auth/request-password-reset" options={{ headerShown: false }} />
                <Stack.Screen name="auth/otp-verify" options={{ headerShown: false }} />
                <Stack.Screen name="auth/change-password" options={{ headerShown: false }} />
            </Stack.Protected>

            <Stack.Screen name="+not-found" />
        </Stack>
    );
}
