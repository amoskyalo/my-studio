import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function CommunityScreenUI({ screen }: Readonly<{ screen: string }>) {
    const dividerColor = useThemeColor({}, 'divider');
    return (
        <ThemedView style={[styles.container, { borderTopColor: dividerColor }]}>
            <ThemedText>{screen}</ThemedText>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        borderTopWidth: 1,
        padding: 16,
    },
});
