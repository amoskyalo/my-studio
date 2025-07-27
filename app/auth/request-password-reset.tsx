import Button from '@/components/Button';
import TextField from '@/components/TextFieldInput';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import Constants from 'expo-constants';
import { Link, useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';

export default function RequestPasswordResetScreen() {
    const router = useRouter();

    const handleSendPasswordResetEmail = () => {
        router.push('/auth/reset-password-otp' as any);
    };

    return (
        <ThemedView style={{ flex: 1 }}>
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={{ gap: 8 }}>
                    <ThemedText type="subtitle" style={{ textAlign: 'center' }}>
                        Forgot Password?
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                        Enter the email associated with your account and we will send you an email with instructions to
                        reset your password.
                    </ThemedText>
                </View>

                <TextField placeholder="Enter your email address" label="Email Address" keyboardType="email-address" />

                <Button onPress={handleSendPasswordResetEmail}>Send password reset email</Button>

                <Link href={{ pathname: '/auth/login' as any }}>
                    <View style={styles.link}>
                        <IconSymbol name="arrow.left" size={20} color="#ed6c02" style={{ marginRight: 8 }} />
                        <ThemedText type="body1" style={{ opacity: 0.8, color: '#ed6c02' }}>
                            Back to Login
                        </ThemedText>
                    </View>
                </Link>
            </KeyboardAvoidingView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Constants.statusBarHeight - 32,
        paddingHorizontal: 16,
        gap: 32,
        justifyContent: 'center',
    },

    link: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
