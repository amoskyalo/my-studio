import { HapticTab } from '@/components/HapticTab';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { communityEngangements } from '@/constants/data';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Image } from 'expo-image';
import React from 'react';
import { FlatList, Platform, StyleSheet, View } from 'react-native';

export default function CommunityScreenUI({ screen }: Readonly<{ screen: string }>) {
    const dividerColor = useThemeColor({}, 'divider');
    const color = useThemeColor({}, 'text');

    const categoryData = communityEngangements.filter((item) => {
        if (screen === 'all') return true;
        return item.category === screen;
    });

    return (
        <ThemedScrollView
            style={[styles.container, { borderTopColor: dividerColor, marginBottom: Platform.OS === 'ios' ? 80 : 0 }]}
        >
            {categoryData.map(({ user, content, engagements, hashtags, category, time }, index) => (
                <View
                    key={index}
                    style={[
                        styles.contentContainer,
                        {
                            borderBottomWidth: index === categoryData.length - 1 ? 0 : 1,
                            borderBottomColor: dividerColor,
                        },
                    ]}
                >
                    <View style={styles.userDetails}>
                        <Image source={user.avatar} style={{ width: 40, height: 40, borderRadius: 8, marginTop: 8 }} />
                        <View style={{ gap: 3, flex: 1 }}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                    <ThemedText type="body1" style={{ fontWeight: '600' }}>
                                        {user.name}
                                    </ThemedText>
                                    <ThemedText type="body2">•</ThemedText>
                                    <ThemedText type="body2">{time}</ThemedText>
                                </View>
                                <HapticTab>
                                    <IconSymbol name="ellipsis" size={20} color={color} />
                                </HapticTab>
                            </View>
                            <ThemedText type="caption" style={styles.categoryText}>
                                {category}
                            </ThemedText>
                        </View>
                    </View>

                    <ThemedText type="subtitle" style={{ fontSize: 18 }}>
                        {content.title}
                    </ThemedText>

                    <ThemedText type="body1" style={{ opacity: 0.9 }}>
                        {content.body}
                    </ThemedText>

                    <View style={{ flexDirection: 'row', gap: 4, flexWrap: 'wrap' }}>
                        {hashtags.map((hashtag, index) => (
                            <ThemedText key={index} style={{ color: '#2196F3' }}>
                                {hashtag}
                            </ThemedText>
                        ))}
                    </View>

                    {content.images.length > 0 && (
                        <FlatList
                            data={content.images}
                            renderItem={({ item }) => (
                                <Image
                                    source={item}
                                    style={{ width: 100, height: 100, borderRadius: 8, marginRight: 16 }}
                                />
                            )}
                            keyExtractor={(item, index) => index.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={{ marginBottom: 8 }}
                        />
                    )}

                    <View style={[styles.engageContainer, { justifyContent: 'space-between' }]}>
                        <View style={styles.engageContainer}>
                            <HapticTab style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                <IconSymbol name="heart" size={20} color={color} />
                                <ThemedText type="body1">{engagements.likes}</ThemedText>
                            </HapticTab>
                            <HapticTab style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                <IconSymbol
                                    name="message.fill"
                                    size={Platform.OS === 'ios' ? 20 : 18}
                                    color={color}
                                    iconLibrary="fontawesome5"
                                />
                                <ThemedText type="body1">{engagements.comments}</ThemedText>
                            </HapticTab>
                        </View>
                        <HapticTab>
                            <IconSymbol
                                name="square.and.arrow.up"
                                size={Platform.OS === 'ios' ? 22 : 20}
                                color={color}
                            />
                        </HapticTab>
                    </View>
                </View>
            ))}
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        borderTopWidth: 1,
        flex: 1,
    },
    userDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    contentContainer: {
        paddingVertical: 16,
        paddingHorizontal: 16,
        gap: 8,
    },
    categoryText: {
        backgroundColor: '#e65100',
        paddingHorizontal: 4,
        paddingBottom: 2,
        paddingTop: 1,
        alignSelf: 'flex-start',
        fontSize: 12,
        borderRadius: 2,
    },

    engageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
});
