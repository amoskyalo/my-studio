import { IconSymbol } from '@/components/ui/IconSymbol';
import { useSession } from '@/context/authcontext';
import { Stack } from 'expo-router';

export function RootNavigator() {
    const { session } = useSession();

    return (
        <Stack>
            <Stack.Protected guard={Boolean(session)}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="details/[id]"
                    options={{
                        headerTitleStyle: {
                            color: 'transparent',
                        },
                        headerBackTitle: 'Back',
                        headerRight: () => <IconSymbol name="square.and.arrow.up" size={28} color="#2196F3" />,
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
