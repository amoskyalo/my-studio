import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { HapticTab } from '@/components/HapticTab';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { journeys } from '@/constants/data';
import { GET_CONTENT_DETAILS } from '@/graphql/content';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { APIResponse, ContentInterface } from '@/types/api';
import { useQuery } from '@apollo/client';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Modal, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const navigation = useNavigation();
    const color = useThemeColor({}, 'divider');
    const secondaryColor = useThemeColor({}, 'textSecondary');
    const journey = journeys.find((journey) => journey.id === id);
    const bottomSheetRef = useRef<BottomSheet>(null);
    const borderColor = useThemeColor({}, 'divider');
    const textColor = useThemeColor({}, 'text');
    const bottomSheetBackgroundColor = useThemeColor({}, 'background');
    const theme = useColorScheme() ?? 'light';
    const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);

    const handleCloseBottomSheet = () => {
        setIsBottomSheetVisible(false);
        bottomSheetRef.current?.close();
    };

    const { data } = useQuery<APIResponse<ContentInterface, 'body'>>(GET_CONTENT_DETAILS, {
        variables: {
            input: {
                id: id as string,
            },
        },
    });

    useEffect(() => {
        if (data) {
            navigation.setOptions({
                headerTitle: data?.response.body.title,
            });
        }
    }, [data, navigation]);

    return (
        <ThemedScrollView style={styles.container}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <View style={[styles.header, { borderColor: color, borderBottomWidth: 1, paddingBottom: 16 }]}>
                    <ThemedText type="body1" style={{ opacity: 0.9 }}>
                        {data?.response.body.description}
                    </ThemedText>

                    <View style={[styles.flexRow, { marginTop: 16, justifyContent: 'space-between' }]}>
                        <View style={[styles.flexRow, { gap: 16 }]}>
                            <View>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="small"
                                    startIcon={<IconSymbol name="eye" size={20} color="#fff" />}
                                >
                                    Watch {data?.response.body.watchCount}
                                </Button>
                            </View>

                            <View>
                                <Button
                                    variant="outlined"
                                    color="secondary"
                                    size="small"
                                    startIcon={<IconSymbol name="heart" size={18} color={secondaryColor} />}
                                >
                                    Donate
                                </Button>
                            </View>
                        </View>

                        <HapticTab
                            onPress={() => setIsBottomSheetVisible(true)}
                            style={{ borderWidth: 4, borderColor: color, borderRadius: 25 }}
                        >
                            <Image
                                source={data?.response.body.creator.profilePictureUrl}
                                style={{ width: 36, height: 36, borderRadius: 25 }}
                            />
                        </HapticTab>
                    </View>
                </View>

                <View style={[styles.header, { display: 'flex', flexDirection: 'column', gap: 24, marginTop: 16 }]}>
                    {data?.response.body.milestones.map(({ title, description, items }, index) => (
                        <View style={{ paddingLeft: 30, position: 'relative' }} key={title}>
                            <ThemedText type="subtitle" style={{ fontWeight: 'semibold', fontSize: 18 }}>
                                {title}
                            </ThemedText>
                            <View style={[styles.flexRow, { marginTop: 8, gap: 4 }]}>
                                <IconSymbol name="calendar" size={16} color={secondaryColor} />
                                <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                    {moment(items[0].createdAt).fromNow()}
                                </ThemedText>
                            </View>

                            <View style={{ marginTop: 8 }}>
                                <ThemedText type="body2">{description}</ThemedText>
                            </View>

                            <View style={{ marginTop: 8 }}>
                                {items.map(({ itemName, storeName, storeLink }) => (
                                    <View key={itemName} style={[styles.flexRow, { justifyContent: 'space-between' }]}>
                                        <ThemedText type="body2">{itemName}</ThemedText>
                                        <ThemedText type="link">
                                            <ExternalLink href={storeLink as any}>{storeName}</ExternalLink>
                                        </ThemedText>
                                    </View>
                                ))}
                            </View>

                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                style={{
                                    marginTop: 10,
                                    gap: 10,
                                    borderBottomWidth: index !== data?.response.body.milestones.length - 1 ? 0.5 : 0,
                                    borderBottomColor: color,
                                    paddingBottom: 24,
                                }}
                                data={items}
                                renderItem={({ item }) => (
                                    <Image
                                        source="https://i.pinimg.com/736x/28/18/88/281888820f7e5303e7ffc8ab0cb18635.jpg"
                                        style={{ width: 100, height: 100, borderRadius: 6, marginRight: 10 }}
                                    />
                                )}
                            />

                            <View
                                style={{
                                    borderWidth: index !== data?.response.body.milestones.length - 1 ? 1 : 0,
                                    borderColor: color,
                                    borderRadius: 2,
                                    position: 'absolute',
                                    left: 6,
                                    top: 30,
                                    bottom: 0,
                                }}
                            >
                                <View
                                    style={{
                                        width: 18,
                                        height: 18,
                                        position: 'absolute',
                                        left: -9,
                                        top: -28,
                                        borderRadius: 50,
                                        backgroundColor: index === 0 ? secondaryColor : 'transparent',
                                    }}
                                />
                            </View>
                        </View>
                    ))}
                </View>

                <Modal transparent visible={isBottomSheetVisible} animationType="slide">
                    <BottomSheet
                        style={{
                            shadowColor: '#000',
                            shadowOffset: {
                                width: 0,
                                height: -4,
                            },
                            shadowOpacity: theme === 'dark' ? 0.9 : 0.4,
                            shadowRadius: theme === 'dark' ? 16 : 8,
                            elevation: theme === 'dark' ? 16 : 8,
                        }}
                        backgroundStyle={{ backgroundColor: bottomSheetBackgroundColor }}
                        ref={bottomSheetRef}
                        handleIndicatorStyle={{ backgroundColor: textColor, height: 6 }}
                    >
                        <BottomSheetView style={{ paddingBottom: 32 }}>
                            <View style={[styles.bottomSheetHeader, { borderColor }]}>
                                <ThemedText type="subtitle">{journey?.user.name}</ThemedText>
                                <HapticTab onPress={handleCloseBottomSheet}>
                                    <IconSymbol name="xmark" size={20} color={textColor} />
                                </HapticTab>
                            </View>

                            <View style={styles.bodyContent}>
                                <View>
                                    <ThemedText type="body1">{journey?.user.about}</ThemedText>
                                </View>

                                <View style={{ marginTop: 16, gap: 8 }}>
                                    <ThemedText type="subtitle">Social Links</ThemedText>
                                    {journey?.user.links.map((link) => (
                                        <View key={link.name}>
                                            <ThemedText type="body1">{link.name}</ThemedText>
                                            <ThemedText type="link">
                                                <ExternalLink href={link.link as any}>{link.link}</ExternalLink>
                                            </ThemedText>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </BottomSheetView>
                    </BottomSheet>
                </Modal>
            </GestureHandlerRootView>
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    header: {
        paddingHorizontal: 18,
    },

    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    bottomSheetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
    },

    bodyContent: {
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
});
