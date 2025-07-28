import Button from '@/components/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { HapticTab } from '@/components/HapticTab';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { journeys } from '@/constants/data';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { FlatList, Modal, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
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


    return (
        <ThemedScrollView style={styles.container}>
            <GestureHandlerRootView style={{ flex: 1 }}>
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
                                    size='medium'
                                    startIcon={<IconSymbol name="heart" size={18} color="#fff" />}
                                >
                                    Donate
                                </Button>
                            </View>
                            <View>
                                <Button
                                    variant="outlined"
                                    color="secondary"
                                    size='medium'
                                    startIcon={<IconSymbol name="eye" size={20} color={secondaryColor} />}
                                >
                                    Watch {journey?.watches}
                                </Button>
                            </View>
                        </View>

                        <HapticTab
                            onPress={() => setIsBottomSheetVisible(true)}
                            style={{ borderWidth: 4, borderColor: color, borderRadius: 25 }}
                        >
                            <Image source={journey?.user.avatar} style={{ width: 38, height: 38, borderRadius: 25 }} />
                        </HapticTab>
                    </View>
                </View>

                <View style={[styles.header, { display: 'flex', flexDirection: 'column', gap: 24 }]}>
                    {journey?.progress.map(({ date, title, description, items }, index) => (
                        <View style={{ paddingLeft: 24, position: 'relative' }} key={title}>
                            <ThemedText type="subtitle" style={{ fontWeight: 'semibold', fontSize: 18 }}>
                                {title}
                            </ThemedText>
                            <View style={[styles.flexRow, { marginTop: 8, gap: 4 }]}>
                                <IconSymbol name="calendar" size={16} color={secondaryColor} />
                                <ThemedText type="caption" style={{ opacity: 0.9, color: secondaryColor }}>
                                    {date}
                                </ThemedText>
                            </View>

                            <View style={{ marginTop: 8 }}>
                                <ThemedText type="body2">{description}</ThemedText>
                            </View>

                            <View style={{ marginTop: 8 }}>
                                {items.map(({ name, link, store }) => (
                                    <View key={name} style={[styles.flexRow, { justifyContent: 'space-between' }]}>
                                        <ThemedText type="body2">{name}</ThemedText>
                                        <ThemedText type="link">
                                            <ExternalLink href={link as any}>{store}</ExternalLink>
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
                                        position: 'absolute',
                                        left: -9,
                                        top: -28,
                                        borderRadius: 25,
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
        marginTop: 16,
        paddingHorizontal: 16,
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
