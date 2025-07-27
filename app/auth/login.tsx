import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import SocialLoginButtons from '@/components/SocialLoginButtons';
import TextField from '@/components/TextFieldInput';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Checkbox } from 'expo-checkbox';
import Constants from 'expo-constants';
import { Link } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';

export default function LoginScreen() {
    const dividerColor = useThemeColor({}, 'divider');

    return (
        <ThemedView style={{ flex: 1 }}>
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View>
                    <ThemedText type="title" style={{ textAlign: 'center' }}>
                        Welcome back!
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                        Happy to see you again, please login to continue
                    </ThemedText>
                </View>

                <View style={{ gap: 8 }}>
                    <View style={styles.inputsWrapper}>
                        <TextField
                            placeholder="Enter your email address"
                            label="Email Address"
                            keyboardType="email-address"
                        />
                        <TextField placeholder="Enter your password" label="Password" type="password" />
                    </View>

                    <View style={styles.sessionRow}>
                        <View style={styles.checkboxRow}>
                            <Checkbox value={true} color="#ed6c02" style={{ height: 16, width: 16 }} />
                            <ThemedText type="body2" style={{ opacity: 0.8 }}>
                                Remember me
                            </ThemedText>
                        </View>
                        <Link href={{ pathname: '/auth/request-password-reset' as any }}>
                            <ThemedText type="body2" style={{ opacity: 0.8, color: '#ed6c02' }}>
                                Forgot Password?
                            </ThemedText>
                        </Link>
                    </View>
                </View>

                <Button>Continue</Button>

                <View style={styles.signUpRow}>
                    <ThemedText type="body1" style={{ opacity: 0.8 }}>
                        Don&apos;t have an account?
                    </ThemedText>
                    <Link href={{ pathname: '/auth/sign-up' as any }}>
                        <ThemedText type="body1" style={{ opacity: 0.8, color: '#ed6c02' }}>
                            Register
                        </ThemedText>
                    </Link>
                </View>

                <View style={styles.socialLoginRow}>
                    <View style={{ height: 1, flex: 1, backgroundColor: dividerColor }} />
                    <ThemedText type="body1" style={{ opacity: 0.8 }}>
                        OR
                    </ThemedText>
                    <View style={{ height: 1, flex: 1, backgroundColor: dividerColor }} />
                </View>

               <SocialLoginButtons />

                <View style={styles.agreeRow}>
                    <ThemedText style={{ opacity: 0.8, textAlign: 'center', lineHeight: 20 }} type="caption">
                        By clicking continue, you agree to our{' '}
                        <ThemedText style={{ color: '#ed6c02', lineHeight: 20 }} type="caption">
                            <ExternalLink href="https://github.com/amoskyalo">User Agreement</ExternalLink>
                        </ThemedText>{' '}
                        and acknowledge that you understand and agree to our{' '}
                        <ThemedText style={{ color: '#ed6c02', lineHeight: 20 }} type="caption">
                            <ExternalLink href="https://github.com/amoskyalo">Privacy Policy</ExternalLink>
                        </ThemedText>
                    </ThemedText>
                </View>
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

    inputsWrapper: {
        gap: 16,
    },

    sessionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    signUpRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    socialLoginRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },

    agreeRow: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 32,
    },
});
