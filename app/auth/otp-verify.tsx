import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { HapticTab } from '@/components/HapticTab';
import HeaderBack from '@/components/HeaderBack';
import { snackbarToast } from '@/components/SnackBar';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { OTP_VERIFY } from '@/graphql/identity';
import { useThemeColor } from '@/hooks/useThemeColor';
import { APIResponse } from '@/types/api';
import { useMutation } from '@apollo/client';
import Constants from 'expo-constants';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';

export default function OtpScreen() {
    const { otpType, email } = useLocalSearchParams();
    const textColor = useThemeColor({}, 'text');
    const router = useRouter();
    const [timer, setTimer] = useState(120);
    const [canResend, setCanResend] = useState(false);
    const [otp, setOtp] = useState('');

    const [OTP, { loading }] = useMutation<APIResponse<any, any>>(OTP_VERIFY);

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setCanResend(true);
        }
    }, [timer]);

    const handleOTP = (type: 'EMAIL_VERIFY' | 'PASSWORD_RESET_VERIFY' | 'RESEND_OTP') => {
        function getVariables() {
            switch (type) {
                case 'PASSWORD_RESET_VERIFY':
                case 'EMAIL_VERIFY':
                    return {
                        input: { otpCode: otp, email },
                        type,
                    };
                case 'RESEND_OTP':
                    return {
                        input: { email },
                        type,
                    };
            }
        }

        if (type === 'RESEND_OTP') {
            setTimer(180);
            setCanResend(false);
        }

        OTP({
            variables: getVariables(),
            onCompleted: (data) => {
                const response = data.response;

                if (response.success) {
                    if (type === 'PASSWORD_RESET_VERIFY') {
                        router.push('/auth/change-password' as any);
                    } else if (type === 'EMAIL_VERIFY') {
                        router.push('/auth/login' as any);
                    } else {
                        snackbarToast.success(response.message, 'top');
                    }
                } else if (response.error) {
                    snackbarToast.error(response.error.message, 'top');
                }
            },
        });
    };

    function getTitleAndSubtitle() {
        switch (otpType) {
            case 'PASSWORD_RESET_VERIFY':
                return {
                    title: 'Forget Password',
                    subtitle: 'Enter 6 - digits code we sent to your email to reset your password.',
                };
            case 'EMAIL_VERIFY':
                return {
                    title: 'Verify your email',
                    subtitle: `Enter 6 - digits code we sent to ${email}`,
                };
        }
    }

    return (
        <ThemedView style={{ flex: 1, paddingTop: Constants.statusBarHeight }}>
            <HeaderBack />
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={{ gap: 4 }}>
                    <ThemedText type="title" style={{ textAlign: 'center' }}>
                        {getTitleAndSubtitle()?.title}
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                        Enter Enter 6 - digits code we sent to{' '}
                        <ThemedText type="link" style={{ fontSize: 16 }}>
                            <ExternalLink href={`mailto:${email}`}>{email}</ExternalLink>
                        </ThemedText>
                    </ThemedText>
                </View>
                <OtpInput
                    numberOfDigits={6}
                    type="numeric"
                    focusColor="#ed6c02"
                    theme={{
                        pinCodeContainerStyle: {
                            borderRadius: 8,
                            flex: 1,
                            marginRight: 8,
                        },
                        pinCodeTextStyle: {
                            color: textColor,
                        },
                    }}
                    onTextChange={(otp) => setOtp(otp)}
                />

                <Button disabled={loading} loading={loading} onPress={() => handleOTP(otpType as any)}>
                    Verify OTP
                </Button>

                <View style={{ alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <ThemedText>Didn&apos;t receive the code? </ThemedText>
                        {canResend ? (
                            <HapticTab onPress={() => handleOTP('RESEND_OTP')}>
                                <ThemedText style={{ color: '#ed6c02', textDecorationLine: 'underline' }}>
                                    Resend code
                                </ThemedText>
                            </HapticTab>
                        ) : (
                            <ThemedText style={{ opacity: 0.6 }}>
                                Resend code in {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}
                            </ThemedText>
                        )}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingRight: 8,
        paddingLeft: 16,
        gap: 32,
        justifyContent: 'center',
    },
});
