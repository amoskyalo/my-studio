import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { journeys } from '@/constants/data';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const color = useThemeColor({}, 'divider');
    const journey = journeys.find((journey) => journey.id === id);

    return (
        <ThemedScrollView style={styles.container}>
            <View style={[styles.header, { borderColor: color, borderBottomWidth: 1, paddingBottom: 16 }]}>
                <View>
                    <ThemedText type="subtitle" style={{ fontSize: 20 }}>
                        {journey?.title}
                    </ThemedText>
                    <ThemedText type="body1" style={{ opacity: 0.9, marginTop: 8 }}>
                        {journey?.description}
                    </ThemedText>
                </View>

                <View style={[styles.flexRow, { marginTop: 16, justifyContent: 'space-between' }]}>
                    <View style={[styles.flexRow, { gap: 16 }]}>
                        <View>
                            <Button
                                variant="contained"
                                color="secondary"
                                startIcon={<IconSymbol name="heart" size={18} color="#fff" />}
                            >
                                Donate
                            </Button>
                        </View>
                        <View>
                            <Button
                                variant="outlined"
                                color="secondary"
                                startIcon={<IconSymbol name="eye" size={20} color="#ff9800" />}
                            >
                                Watch {journey?.watches}
                            </Button>
                        </View>
                    </View>

                    <View style={{ borderWidth: 2, borderColor: color, borderRadius: 25 }}>
                        <Image
                            source="https://avatars.githubusercontent.com/u/91586973?s=400&u=1d8f7eb2b3502861f5e9f7abb123951301602fa5&v=4"
                            style={{ width: 40, height: 40, borderRadius: 25 }}
                        />
                    </View>
                </View>
            </View>

            <View style={[styles.header, { display: 'flex', flexDirection: 'column', gap: 24 }]}>
                {journey?.progress.map(({ date, title, description, items }, index) => (
                    <View style={{ paddingLeft: 24, position: 'relative' }} key={title}>
                        <ThemedText type="subtitle" style={{ fontWeight: 'semibold' }}>
                            {title}
                        </ThemedText>
                        <View style={[styles.flexRow, { marginTop: 8, gap: 4 }]}>
                            <IconSymbol name="calendar" size={16} color="#2196F3" />
                            <ThemedText type="caption" style={{ opacity: 0.9, color: '#2196F3' }}>
                                {date}
                            </ThemedText>
                        </View>

                        <View style={{ marginTop: 16 }}>
                            <ThemedText type="body2">{description}</ThemedText>
                        </View>

                        <View style={{ marginTop: 16 }}>
                            <ThemedText type="body1" style={{ fontWeight: 'semibold' }}>
                                Items Added:
                            </ThemedText>
                            <View style={{ marginTop: 4 }}>
                                {items.map(({ name, link, store }) => (
                                    <View key={name} style={[styles.flexRow, { justifyContent: 'space-between' }]}>
                                        <ThemedText type="body2">{name}</ThemedText>
                                        <ThemedText type="link">
                                            <ExternalLink href={link as any}>{store}</ExternalLink>
                                        </ThemedText>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <FlatList
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={{
                                marginTop: 10,
                                gap: 10,
                                borderBottomWidth: index !== journey?.progress.length - 1 ? 0.5 : 0,
                                borderBottomColor: color,
                                paddingBottom: 24,
                            }}
                            data={items}
                            renderItem={({ item }) => (
                                <Image
                                    source={item.image}
                                    style={{ width: 100, height: 100, borderRadius: 6, marginRight: 10 }}
                                />
                            )}
                        />

                        <View
                            style={{
                                borderWidth: index !== journey?.progress.length - 1 ? 1 : 0,
                                borderColor: color,
                                borderRadius: 2,
                                position: 'absolute',
                                left: 0,
                                top: 30,
                                bottom: 0,
                            }}
                        >
                            <View
                                style={{
                                    width: 18,
                                    height: 18,
                                    borderColor: color,
                                    position: 'absolute',
                                    left: -9,
                                    top: -28,
                                    borderWidth: 2,
                                    borderRadius: 25,
                                    backgroundColor: index === 0 ? '#2196F3' : 'transparent',
                                }}
                            />
                        </View>
                    </View>
                ))}
            </View>
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    header: {
        marginTop: 16,
        paddingHorizontal: 16,
    },

    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
