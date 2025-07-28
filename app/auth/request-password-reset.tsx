import Button from '@/components/Button';
import HeaderBack from '@/components/HeaderBack';
import { snackbarToast } from '@/components/SnackBar';
import TextField from '@/components/TextFieldInput';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { OTP_VERIFY } from '@/graphql/identity';
import { APIResponse } from '@/types/api';
import { useMutation } from '@apollo/client';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { object, string } from 'yup';

export default function RequestPasswordResetScreen() {
    const router = useRouter();
    const [OTP, { loading }] = useMutation<APIResponse<any, any>>(OTP_VERIFY);

    const validationSchema = object().shape({
        email: string().email('Invalid email address').required('Email address is required'),
    });

    const handleRequestPasswordReset = (values: { email: string }) => {
        OTP({
            variables: {
                input: values,
                type: 'PASSWORD_RESET_REQUEST',
            },
            onCompleted: (data) => {
                const response = data.response;

                if (response.success) {
                    router.push({
                        pathname: '/auth/otp-verify',
                        params: {
                            otpType: 'PASSWORD_RESET_VERIFY',
                            email: values.email,
                        },
                    });
                } else if (response.error) {
                    snackbarToast.error(response.error.message, 'top');
                }
            },
        });
    };

    return (
        <Formik initialValues={{ email: '' }} onSubmit={handleRequestPasswordReset} validationSchema={validationSchema}>
            {({ values, handleChange, handleSubmit, handleBlur, errors, touched }) => {
                return (
                    <ThemedView style={{ flex: 1, paddingTop: Constants.statusBarHeight }}>
                        <HeaderBack />
                        <KeyboardAvoidingView
                            style={styles.container}
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        >
                            <View style={{ gap: 8 }}>
                                <ThemedText type="title" style={{ textAlign: 'center' }}>
                                    Forgot Password?
                                </ThemedText>
                                <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                                    Enter the email associated with your account and we will send you an email with
                                    instructions to reset your password.
                                </ThemedText>
                            </View>

                            <TextField
                                autoFocus
                                placeholder="Enter your email address"
                                label="Email Address"
                                keyboardType="email-address"
                                value={values.email}
                                onChangeText={handleChange('email')}
                                onBlur={handleBlur('email')}
                                error={touched.email && !!errors.email}
                                errorText={errors.email}
                            />

                            <Button loading={loading} disabled={loading} onPress={() => handleSubmit()}>
                                Send password reset email
                            </Button>
                        </KeyboardAvoidingView>
                    </ThemedView>
                );
            }}
        </Formik>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
       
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
