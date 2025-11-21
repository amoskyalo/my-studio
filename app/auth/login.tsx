import Button from '@/components/Button';
import { snackbarToast } from '@/components/SnackBar';
import TextField from '@/components/TextFieldInput';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useSession } from '@/context/authcontext';
import { MOCK_CREDENTIALS, MOCK_LOGIN_RESPONSE } from '@/data/mockData';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Checkbox } from 'expo-checkbox';
import Constants from 'expo-constants';
import { Link, useRouter } from 'expo-router';
import { Formik } from 'formik';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { object, string } from 'yup';

export default function LoginScreen() {
    const dividerColor = useThemeColor({}, 'divider');
    const { signIn } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSubmit = (values: { email: string; password: string }) => {
        setLoading(true);

        // Simulate API delay
        setTimeout(() => {
            // Check if credentials match mock credentials
            const isValidEmail = values.email === MOCK_CREDENTIALS.email;
            const isValidPassword = values.password === MOCK_CREDENTIALS.password;

            if (isValidEmail && isValidPassword) {
                signIn(MOCK_LOGIN_RESPONSE.loginData.token);
                snackbarToast.success('Login successful!', 'top');
                router.push('/(tabs)');
            } else {
                snackbarToast.error('Invalid email or password. Use amoskyalo@gmail.com / demopass', 'top');
            }

            setLoading(false);
        }, 1000);
    };

    const validationSchema = object().shape({
        email: string().email('Invalid email address').required('Email address is required'),
        password: string().required('Password is required'),
    });

    return (
        <Formik
            initialValues={{ email: MOCK_CREDENTIALS.email, password: MOCK_CREDENTIALS.password }}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
        >
            {({ handleChange, handleSubmit, handleBlur, values, errors, touched }) => {
                return (
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                        <ThemedView style={styles.container}>
                            <View>
                                <ThemedText type="title" style={{ textAlign: 'center', opacity: 0.8 }}>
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
                                        value={values.email}
                                        onChangeText={handleChange('email')}
                                        onBlur={handleBlur('email')}
                                        error={touched.email && !!errors.email}
                                        errorText={errors.email}
                                    />
                                    <TextField
                                        placeholder="Enter your password"
                                        label="Password"
                                        type="password"
                                        value={values.password}
                                        onChangeText={handleChange('password')}
                                        onBlur={handleBlur('password')}
                                        error={touched.password && !!errors.password}
                                        errorText={errors.password}
                                    />
                                </View>

                                <View style={styles.sessionRow}>
                                    <View style={styles.checkboxRow}>
                                        <Checkbox value={true} color="#ed6c02" style={{ height: 16, width: 16 }} />
                                        <ThemedText type="body2" style={{ opacity: 0.7 }}>
                                            Remember me
                                        </ThemedText>
                                    </View>
                                    <Link href={{ pathname: '/auth/request-password-reset' as any }}>
                                        <ThemedText type="body2" style={{ opacity: 0.7, color: '#ed6c02' }}>
                                            Forgot Password?
                                        </ThemedText>
                                    </Link>
                                </View>
                            </View>

                            <Button disabled={loading} loading={loading} onPress={() => handleSubmit()}>
                                Continue
                            </Button>

                            <View style={styles.signUpRow}>
                                <ThemedText type="body1" style={{ opacity: 0.7 }}>
                                    Don&apos;t have an account?
                                </ThemedText>
                                <Link href={{ pathname: '/auth/sign-up' as any }}>
                                    <ThemedText type="body1" style={{ opacity: 0.7, color: '#ed6c02' }}>
                                        Register
                                    </ThemedText>
                                </Link>
                            </View>

                            {/* <View style={styles.socialLoginRow}>
                            <View style={{ height: 1, flex: 1, backgroundColor: dividerColor }} />
                            <ThemedText type="body1" style={{ opacity: 0.8 }}>
                                OR
                            </ThemedText>
                            <View style={{ height: 1, flex: 1, backgroundColor: dividerColor }} />
                        </View>

                        <SocialLoginButtons /> */}

                            {/* <View style={styles.agreeRow}>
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
                        </View> */}
                        </ThemedView>
                    </KeyboardAvoidingView>
                );
            }}
        </Formik>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Constants.statusBarHeight,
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
