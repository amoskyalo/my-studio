import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { journeys } from '@/constants/data';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';

export default function HomeScreen({ screen }: Readonly<{ screen: string }>) {
    const color = useThemeColor({}, 'text');
    const dividerColor = useThemeColor({}, 'divider');
    const secondaryColor = useThemeColor({}, 'textSecondary');

    return (
        <ThemedScrollView
            style={[styles.container, { borderTopColor: dividerColor, marginBottom: Platform.OS === 'ios' ? 80 : 0 }]}
        >
            <View style={{ paddingHorizontal: 16 }}>
                {journeys.map((journey, index) => (
                    <View
                        style={{
                            marginTop: 16,
                            borderBottomWidth: index === journeys.length - 1 ? 0 : 1,
                            borderBottomColor: dividerColor,
                            paddingBottom: 16,
                        }}
                        key={journey.id}
                    >
                        <Link href={{ pathname: '/details/[id]' as any, params: { id: journey.id } }}>
                            <View style={{ width: '100%' }}>
                                <Image
                                    source={journey.cover_image}
                                    style={{ width: '100%', height: 200, borderRadius: 6 }}
                                />

                                <View style={[styles.flexRow, { marginTop: 10, alignItems: 'flex-start', gap: 8 }]}>
                                    <View style={{ flex: 1 }}>
                                        <ThemedText type="subtitle" style={{ fontSize: 18 }} numberOfLines={1}>
                                            {journey.title}
                                        </ThemedText>
                                        <View style={[styles.flexRow, { marginTop: 2, gap: 4 }]}>
                                            <ThemedText type="caption" style={{ opacity: 0.9 }}>
                                                @{journey.user.name}
                                            </ThemedText>
                                        </View>
                                    </View>

                                    <View style={[styles.flexRow, { gap: 4 }]}>
                                        <IconSymbol name="eye" size={20} color={color} />
                                        <ThemedText type="caption" style={{ opacity: 0.9 }}>
                                            {journey.watches}
                                        </ThemedText>
                                    </View>
                                </View>

                                <View style={{ marginTop: 6 }}>
                                    <ThemedText type="body1" style={{ opacity: 0.9 }} numberOfLines={2}>
                                        {journey.description}
                                    </ThemedText>
                                </View>

                                <View style={[styles.flexRow, { marginTop: 8, gap: 4 }]}>
                                    <IconSymbol name="calendar" size={16} color={secondaryColor} />
                                    <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                        {journey.total_updates} updates
                                    </ThemedText>
                                    <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                        •
                                    </ThemedText>
                                    <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                        {journey.last_update_date}
                                    </ThemedText>
                                </View>
                            </View>
                        </Link>
                    </View>
                ))}
            </View>
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        borderTopWidth: 1,
        flex: 1,
    },

    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    header: {
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 8,
    },

    input: {
        flex: 1,
        padding: 12,
        color: '#ECEDEE',
    },
});
