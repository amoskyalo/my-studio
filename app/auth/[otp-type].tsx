import Button from '@/components/Button';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import Constants from 'expo-constants';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';

export default function OtpScreen() {
    const params = useLocalSearchParams();
    const type = params['otp-type'];
    const textColor = useThemeColor({}, 'text');
    const router = useRouter();
    const [timer, setTimer] = useState(120);
    const [canResend, setCanResend] = useState(false);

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

    const handleResendCode = () => {
        setTimer(120);
        setCanResend(false);
    };

    const handleVerifyOtp = () => {
        if (type === 'reset-password-otp') {
            router.push('/auth/change-password' as any);
        } else {
            router.push('/auth/login' as any);
        }
    };

    function getTitleAndSubtitle() {
        switch (type) {
            case 'reset-password-otp':
                return {
                    title: 'Forget Password',
                    subtitle: 'Enter 6 - digits code we sent to your email to reset your password.',
                };
            case 'sign-up-otp':
                return {
                    title: 'Verify your email',
                    subtitle: 'Enter 6 - digits code we sent to your email to verify your email address.',
                };
        }
    }

    return (
        <ThemedView style={{ flex: 1 }}>
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={{ gap: 4 }}>
                    <ThemedText type="subtitle" style={{ textAlign: 'center' }}>
                        {getTitleAndSubtitle()?.title}
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                        {getTitleAndSubtitle()?.subtitle}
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
                />

                <Button onPress={handleVerifyOtp}>Verify OTP</Button>

                <ThemedText style={{ textAlign: 'center' }}>
                    Didn&apos;t receive the code?{' '}
                    {canResend ? (
                        <Pressable onPress={handleResendCode}>
                            <ThemedText style={{ color: '#ed6c02', textDecorationLine: 'underline' }}>
                                Resend code
                            </ThemedText>
                        </Pressable>
                    ) : (
                        <ThemedText style={{ opacity: 0.6 }}>
                            Resend code in {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}
                        </ThemedText>
                    )}
                </ThemedText>
            </KeyboardAvoidingView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Constants.statusBarHeight - 32,
        paddingRight: 8,
        paddingLeft: 16,
        gap: 32,
        justifyContent: 'center',
    },
});
