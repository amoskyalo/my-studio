import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import SocialLoginButtons from '@/components/SocialLoginButtons';
import TextField from '@/components/TextFieldInput';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';
import Constants from 'expo-constants';
import { Link, useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';

export default function SignUpScreen() {
    const dividerColor = useThemeColor({}, 'divider');
    const router = useRouter();

    const handleRegister = () => {
        router.push('/auth/sign-up-otp' as any);
    };

    return (
        <ThemedScrollView
            style={{
                flex: 1,
                paddingTop: Constants.statusBarHeight + 32,
                paddingHorizontal: 16,
            }}
        >
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View>
                    <ThemedText type="title" style={{ textAlign: 'center' }}>
                        Register
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                        Create an account to continue
                    </ThemedText>
                </View>

                <View style={{ gap: 8 }}>
                    <View style={styles.inputsWrapper}>
                        <View style={styles.nameInputsWrapper}>
                            <View style={{ flex: 1 }}>
                                <TextField placeholder="Enter your first name" label="First Name" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <TextField placeholder="Enter your last name" label="Last Name" />
                            </View>
                        </View>
                        <TextField
                            placeholder="Enter your email address"
                            label="Email Address"
                            keyboardType="email-address"
                        />
                        <TextField placeholder="Enter your password" label="Password" type="password" />
                    </View>
                </View>

                <Button onPress={handleRegister}>Create Account</Button>

                <View style={styles.signUpRow}>
                    <ThemedText type="body1" style={{ opacity: 0.8 }}>
                        Already have an account?
                    </ThemedText>
                    <Link href={{ pathname: '/auth/login' as any }}>
                        <ThemedText type="body1" style={{ opacity: 0.8, color: '#ed6c02' }}>
                            Login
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
                        By clicking create account, you agree to our{' '}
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
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 32,
        justifyContent: 'center',
    },

    nameInputsWrapper: {
        flexDirection: 'row',
        gap: 16,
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
