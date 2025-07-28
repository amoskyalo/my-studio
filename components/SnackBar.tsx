import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { buttonColors } from '@/constants/Colors';
import Constants from 'expo-constants';
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

type Callback = (arg: CallbackArgs) => void;

type CallbackArgs = {
    message: string;
    severity: 'error' | 'success';
    position: 'top' | 'bottom';
};

const snackbarEvents = {
    callBacks: [] as Callback[],

    on(callback: Callback) {
        this.callBacks.push(callback);
    },

    off(callback: Callback) {
        this.callBacks = this.callBacks.filter((call) => call !== callback);
    },

    trigger(data: CallbackArgs) {
        this.callBacks.forEach((callback) => callback(data));
    },
};

export const snackbarToast = {
    success(message: string, position: 'top' | 'bottom') {
        snackbarEvents.trigger({ message, position, severity: 'success' });
    },

    error(message: string, position: 'top' | 'bottom') {
        snackbarEvents.trigger({ message, position, severity: 'error' });
    },
};

export const Snackbar = ({ message, severity, position }: CallbackArgs) => {
    const backgroundColor = severity === 'error' ? buttonColors.error.main : buttonColors.success.main;
    const icon = severity === 'error' ? 'exclamationmark.circle' : 'checkmark.circle';

    return (
        <View
            style={{
                position: 'absolute',
                [position]: position === 'bottom' ? 30 : Constants.statusBarHeight,
                left: 16,
                right: 16,
                flexDirection: 'row',
                gap: 8,
                alignItems: 'center',
                backgroundColor,
                padding: 10,
                borderRadius: 4,
            }}
        >
            <IconSymbol name={icon} size={20} color="#fff" />
            <ThemedText type="body1" style={{ color: '#fff' }}>
                {message}
            </ThemedText>
        </View>
    );
};

export const SnackbarContainer = () => {
    const [snackbarData, setSnackbarData] = useState<CallbackArgs | null>(null);

    const onClose = useCallback(() => {
        setSnackbarData(null);
    }, []);

    useEffect(() => {
        const handleEvents = (data: CallbackArgs) => {
            setSnackbarData(data);
        };

        snackbarEvents.on(handleEvents);

        return () => snackbarEvents.off(handleEvents);
    }, []);

    useEffect(() => {
        if (!snackbarData) return;
        const timer = setTimeout(onClose, 6000);
        return () => clearTimeout(timer);
    }, [onClose, snackbarData]);

    return (
        snackbarData && (
            <Snackbar
                message={snackbarData.message}
                position={snackbarData.position ?? 'bottom'}
                severity={snackbarData.severity ?? 'success'}
            />
        )
    );
};
