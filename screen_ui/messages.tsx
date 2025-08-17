import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { messages } from '@/constants/data';
import { useThemeColor } from '@/hooks/useThemeColor';
import { StyleSheet, View } from 'react-native';

export default function MessagesUI() {
    const dividerColor = useThemeColor({}, 'divider');
    const secondaryColor = useThemeColor({}, 'textSecondary');

    return messages.length === 0 ? (
        <ThemedView
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 24,
                gap: 4,
                marginBottom: 80,
            }}
        >
            <View
                style={{
                    padding: 10,
                    borderRadius: 8,
                    backgroundColor: '#e6510030',
                    marginTop: 4,
                }}
            >
                <IconSymbol name="message.badge" size={32} color="#e65100" iconLibrary="fontawesome5" />
            </View>
            <ThemedText type="subtitle2" style={{ color: secondaryColor }}>
                Nothing to show here!
            </ThemedText>
            <ThemedText type="body2" style={{ textAlign: 'center' }}>
                You currently have no messages. We will notify you when something new pops up!
            </ThemedText>
        </ThemedView>
    ) : (
        <ThemedScrollView style={[styles.container, { borderTopColor: dividerColor }]}>
            <View style={{ paddingHorizontal: 16 }}>
                <ThemedText>Messages</ThemedText>
            </View>
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        borderTopWidth: 1,
        flex: 1,
        marginBottom: 80,
        paddingTop: 8,
    },

    flexRow: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
});
