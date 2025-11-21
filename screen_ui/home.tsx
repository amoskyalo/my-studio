import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useMockData } from '@/context/mockdatacontext';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import moment from 'moment';
import { Platform, StyleSheet, View } from 'react-native';

export default function HomeScreen({ screen }: Readonly<{ screen: string }>) {
    const color = useThemeColor({}, 'text');
    const dividerColor = useThemeColor({}, 'divider');
    const secondaryColor = useThemeColor({}, 'textSecondary');
    const cardBackground = useThemeColor({}, 'background');

    const { content } = useMockData();
    const loading = false;

    return (
        <ThemedScrollView
            style={[styles.container, { borderTopColor: dividerColor, marginBottom: Platform.OS === 'ios' ? 80 : 0 }]}
        >
            <View style={{ padding: 16, gap: 24 }}>
                {!loading &&
                    content.map((contentItem, index: number) => (
                        <View key={contentItem.id}>
                            <Link href={{ pathname: '/details/[id]' as any, params: { id: contentItem.id } }}>
                                <View style={styles.card}>
                                    <View style={styles.userContainer}>
                                        <View style={styles.user}>
                                            <Image
                                                source={contentItem.creator.profilePictureUrl}
                                                style={styles.userAvatar}
                                                contentFit="cover"
                                            />
                                            <View>
                                                <ThemedText type="body1" numberOfLines={2} style={styles.userName}>
                                                    {contentItem.creator.firstName + ' ' + contentItem.creator.lastName}
                                                </ThemedText>
                                                <ThemedText
                                                    type="caption"
                                                    numberOfLines={2}
                                                    style={styles.userUsername}
                                                >
                                                    @{contentItem.creator.username}
                                                </ThemedText>
                                            </View>
                                        </View>

                                        <IconSymbol name="ellipsis" size={24} color={color} />
                                    </View>

                                    <Image
                                        source={contentItem.coverImageUrl}
                                        style={styles.cardImage}
                                        contentFit="cover"
                                    />

                                    <View style={styles.cardContent}>
                                        <View style={styles.titleRow}>
                                            <View style={{ flex: 1 }}>
                                                <ThemedText type="body2" style={styles.title} numberOfLines={2}>
                                                    {contentItem.title}
                                                </ThemedText>
                                            </View>

                                            <View>
                                                <IconSymbol name="bookmark" size={20} color={color} />
                                            </View>
                                        </View>

                                        <View>
                                            <ThemedText type="body1" style={styles.description} numberOfLines={2}>
                                                {contentItem.description}
                                            </ThemedText>
                                        </View>

                                        <View style={styles.metadataRow}>
                                            <IconSymbol name="eye" size={18} color={secondaryColor} />
                                            <ThemedText
                                                type="caption"
                                                style={[styles.metadata, { color: secondaryColor }]}
                                            >
                                                {contentItem.watchCount} watch
                                            </ThemedText>
                                            <ThemedText
                                                type="caption"
                                                style={[styles.metadata, { color: secondaryColor }]}
                                            >
                                                •
                                            </ThemedText>
                                            <ThemedText
                                                type="caption"
                                                style={[styles.metadata, { color: secondaryColor }]}
                                            >
                                                Updated {moment(contentItem.updatedAt).fromNow()}
                                            </ThemedText>
                                        </View>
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

    card: {
        width: '100%',
        overflow: 'hidden',
    },

    userContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        flex: 1,
    },

    user: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },

    userAvatar: {
        width: 38,
        height: 38,
        borderRadius: 20,
    },

    userName: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 18,
    },

    userUsername: {
        fontSize: 12,
        fontWeight: '400',
        opacity: 0.7,
    },

    cardImage: {
        width: '100%',
        height: 240,
        borderRadius: 24,
        marginTop: 12,
    },

    cardContent: {
        paddingTop: 12,
        gap: 6,
    },

    titleRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        justifyContent: 'space-between',
    },

    title: {
        fontSize: 18,
        fontWeight: '700',
    },

    usernameBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginTop: 2,
    },

    username: {
        fontSize: 12,
        fontWeight: '500',
    },

    watchBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },

    watchCount: {
        fontSize: 14,
        fontWeight: '600',
    },

    description: {
        fontSize: 14,
        lineHeight: 20,
        opacity: 0.8,
    },

    metadataRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: -2,
    },

    metadata: {
        fontSize: 12,
        opacity: 0.9,
    },

    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
