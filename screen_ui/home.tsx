import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { GET_CONTENT_LIST } from '@/graphql/content';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ContentInterface } from '@/types/api';
import { useQuery } from '@apollo/client';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import moment from 'moment';
import { Platform, StyleSheet, View } from 'react-native';

export default function HomeScreen({ screen }: Readonly<{ screen: string }>) {
    const color = useThemeColor({}, 'text');
    const dividerColor = useThemeColor({}, 'divider');
    const secondaryColor = useThemeColor({}, 'textSecondary');

    const { data, loading } = useQuery(GET_CONTENT_LIST);

    return (
        <ThemedScrollView
            style={[styles.container, { borderTopColor: dividerColor, marginBottom: Platform.OS === 'ios' ? 80 : 0 }]}
        >
            <View style={{ paddingHorizontal: 16 }}>
                {!loading &&
                    data.response.body.content.map((content: ContentInterface, index: number) => (
                        <View
                            style={{
                                marginTop: 16,
                                borderBottomWidth: index === data.response.body.content.length - 1 ? 0 : 1,
                                borderBottomColor: dividerColor,
                                paddingBottom: 16,
                            }}
                            key={content.id}
                        >
                            <Link href={{ pathname: '/details/[id]' as any, params: { id: content.id } }}>
                                <View style={{ width: '100%' }}>
                                    <Image
                                        source={content.coverImageUrl}
                                        style={{ width: '100%', height: 200, borderRadius: 6 }}
                                    />

                                    <View style={[styles.flexRow, { marginTop: 10, alignItems: 'flex-start', gap: 8 }]}>
                                        <View style={{ flex: 1 }}>
                                            <ThemedText type="subtitle" style={{ fontSize: 18 }} numberOfLines={1}>
                                                {content.title}
                                            </ThemedText>
                                            <View style={[styles.flexRow, { marginTop: 2, gap: 4 }]}>
                                                <ThemedText type="caption" style={{ opacity: 0.9 }}>
                                                    @{content.creator.username}
                                                </ThemedText>
                                            </View>
                                        </View>

                                        <View style={[styles.flexRow, { gap: 4 }]}>
                                            <IconSymbol name="eye" size={20} color={color} />
                                            <ThemedText type="caption" style={{ opacity: 0.9 }}>
                                                {content.watchCount}
                                            </ThemedText>
                                        </View>
                                    </View>

                                    <View style={{ marginTop: 6 }}>
                                        <ThemedText type="body1" style={{ opacity: 0.9 }} numberOfLines={2}>
                                            {content.description}
                                        </ThemedText>
                                    </View>

                                    <View style={[styles.flexRow, { marginTop: 8, gap: 4 }]}>
                                        <IconSymbol name="calendar" size={16} color={secondaryColor} />
                                        <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                            {content.milestones.length} update{content.milestones.length > 1 ? 's' : ''}
                                        </ThemedText>
                                        <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                            •
                                        </ThemedText>
                                        <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                            {moment(content.updatedAt).fromNow()}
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
