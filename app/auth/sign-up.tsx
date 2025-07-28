import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { snackbarToast } from '@/components/SnackBar';
import SocialLoginButtons from '@/components/SocialLoginButtons';
import TextField from '@/components/TextFieldInput';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { USER_AUTH } from '@/graphql/identity';
import { useThemeColor } from '@/hooks/useThemeColor';
import { APIResponse } from '@/types/api';
import { useMutation } from '@apollo/client';
import Constants from 'expo-constants';
import { Link, useRouter } from 'expo-router';
import { Formik } from 'formik';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { object, string } from 'yup';

export default function SignUpScreen() {
    const dividerColor = useThemeColor({}, 'divider');
    const router = useRouter();

    const initialValues = {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    };

    const [handleAuth, { loading }] = useMutation<APIResponse<any, any>>(USER_AUTH);

    const handleRegister = (values: typeof initialValues) => {
        handleAuth({
            variables: {
                input: values,
                type: 'REGISTER',
            },
            onCompleted: (data) => {
                const response = data.response;

                if (response.success) {
                    router.push({
                        pathname: '/auth/otp-verify',
                        params: {
                            otpType: 'EMAIL_VERIFY',
                            email: response.registerData,
                        },
                    });
                } else if (response.error) {
                    snackbarToast.error(response.error.message, 'top');
                }
            },
        });
    };

    const validationSchema = object().shape({
        firstName: string()
            .min(2, 'First name too short')
            .max(20, 'First name too long')
            .required('First name is required'),
        lastName: string()
            .min(2, 'Last name too short')
            .max(20, 'Last name too long')
            .required('Last name is required'),
        email: string().email('Invalid email address').required('Email address is required'),
        password: string().min(8, 'Password must be at least 8 characters long').required('Password is required'),
    });

    return (
        <Formik initialValues={initialValues} onSubmit={handleRegister} validationSchema={validationSchema}>
            {({ values, handleChange, handleSubmit, handleBlur, errors, touched }) => {
                return (
                    <ThemedScrollView
                        style={{
                            flex: 1,
                            paddingTop: Constants.statusBarHeight + 32,
                            paddingHorizontal: 16,
                        }}
                    >
                        <ThemedView style={styles.container}>
                            <View>
                                <ThemedText type="title" style={{ textAlign: 'center' }}>
                                    Register
                                </ThemedText>
                                <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                                    Create an account to continue
                                </ThemedText>
                            </View>

                            <View style={{ gap: 8 }}>
                                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                                    <View style={styles.nameInputsWrapper}>
                                        <View style={{ flex: 1 }}>
                                            <TextField
                                                placeholder="Enter your first name"
                                                label="First Name"
                                                value={values.firstName}
                                                onChangeText={handleChange('firstName')}
                                                onBlur={handleBlur('firstName')}
                                                error={touched.firstName && !!errors.firstName}
                                                errorText={errors.firstName}
                                            />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <TextField
                                                placeholder="Enter your last name"
                                                label="Last Name"
                                                value={values.lastName}
                                                onChangeText={handleChange('lastName')}
                                                onBlur={handleBlur('lastName')}
                                                error={touched.lastName && !!errors.lastName}
                                                errorText={errors.lastName}
                                            />
                                        </View>
                                    </View>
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
                                    <View style={{ marginTop: 16 }}>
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
                                </KeyboardAvoidingView>
                            </View>

                            <Button onPress={() => handleSubmit()} loading={loading} disabled={loading}>
                                Create Account
                            </Button>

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
                                <ThemedText
                                    style={{ opacity: 0.8, textAlign: 'center', lineHeight: 20 }}
                                    type="caption"
                                >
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
                        </ThemedView>
                    </ThemedScrollView>
                );
            }}
        </Formik>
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
        marginBottom: 16,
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
