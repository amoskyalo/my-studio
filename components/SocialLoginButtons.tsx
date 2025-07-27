import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './ThemedText';

export default function SocialLoginButtons() {
    const dividerColor = useThemeColor({}, 'divider');
    const theme = useColorScheme() ?? 'light';

    const appleIcon =
        theme === 'light'
            ? require('@/assets/images/apple-icon-dark.png')
            : require('@/assets/images/apple-icon-light.png');
    return (
        <View style={styles.socialLoginButtons}>
            <View style={[styles.socialLoginButton, { borderColor: dividerColor }]}>
                <Image source={appleIcon} style={{ width: 20, height: 20 }} />
                <ThemedText type="body1" style={{ fontWeight: '600' }}>
                    Apple
                </ThemedText>
            </View>

            <View style={[styles.socialLoginButton, { borderColor: dividerColor }]}>
                <Image source={require('@/assets/images/google-icon.png')} style={{ width: 20, height: 20 }} />
                <ThemedText type="body1" style={{ fontWeight: '600' }}>
                    Google
                </ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    socialLoginButtons: {
        gap: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },

    socialLoginButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        height: 54,
        justifyContent: 'center',
        borderRadius: 45,
        flex: 1,
    },
});
