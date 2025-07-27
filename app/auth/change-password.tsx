import Button from '@/components/Button';
import TextField from '@/components/TextFieldInput';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';

export default function ChangePasswordScreen() {
    const router = useRouter();

    const handleChangePassword = () => {
        router.push('/auth/login' as any);
    };

    return (
        <ThemedView style={{ flex: 1 }}>
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={{ gap: 8 }}>
                    <ThemedText type="subtitle" style={{ textAlign: 'center' }}>
                        Change Password
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.8, textAlign: 'center' }}>
                        Your new password must be different from your old passwords.
                    </ThemedText>
                </View>

                <TextField placeholder="Enter your new password" label="New Password" type="password" />
                <TextField placeholder="Confirm your new password" label="Confirm Password" type="password" />

                <Button onPress={handleChangePassword}>Change Password</Button>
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
