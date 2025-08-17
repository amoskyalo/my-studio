import Button from '@/components/Button';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { notifications } from '@/constants/data';
import { useThemeColor } from '@/hooks/useThemeColor';
import { StyleSheet, View } from 'react-native';

export default function NotificationsUI() {
    const dividerColor = useThemeColor({}, 'divider');
    const secondaryColor = useThemeColor({}, 'textSecondary');

    return notifications.length === 0 ? (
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
                    borderRadius: 25,
                    backgroundColor: '#e6510030',
                    marginTop: 4,
                }}
            >
                <IconSymbol name="bell.fill" size={32} color="#e65100" />
            </View>
            <ThemedText type="subtitle2" style={{ color: secondaryColor }}>
                Nothing to show here!
            </ThemedText>
            <ThemedText type="body2" style={{ textAlign: 'center' }}>
                You currently have no notifications! We will notify you when something new pops up!
            </ThemedText>
        </ThemedView>
    ) : (
        <ThemedScrollView style={[styles.container, { borderTopColor: dividerColor }]}>
            <View style={{ paddingHorizontal: 16 }}>
                <ThemedText style={{ color: secondaryColor }}>Today</ThemedText>

                <View style={{ marginTop: 8, gap: 12 }}>
                    {notifications.map((notification) => (
                        <View key={notification.id} style={[styles.flexRow, { gap: 16, alignItems: 'flex-start' }]}>
                            <View
                                style={{
                                    padding: 10,
                                    borderRadius: 8,
                                    backgroundColor: '#e6510030',
                                    marginTop: 4,
                                }}
                            >
                                <IconSymbol
                                    name={notification.type === 'product_post' ? 'tag' : 'bell.fill'}
                                    size={18}
                                    color="#e65100"
                                />
                            </View>
                            <View style={{ flex: 1, gap: 8 }}>
                                <View style={{ gap: 4 }}>
                                    <ThemedText type="body2">{notification.data}</ThemedText>
                                    <ThemedText type="caption" style={{ opacity: 0.7 }}>
                                        {notification.time}
                                    </ThemedText>
                                </View>
                                {notification.type === 'product_post' && (
                                    <View style={[styles.flexRow, { justifyContent: 'flex-start' }]}>
                                        <Button buttonHeight={30} size="small">Click to view</Button>
                                    </View>
                                )}
                            </View>
                        </View>
                    ))}
                </View>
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
