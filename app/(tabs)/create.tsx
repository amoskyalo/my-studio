import Button from '@/components/Button';
import { HapticTab } from '@/components/HapticTab';
import ImagePicker from '@/components/ImagePicker';
import SelectField from '@/components/SelectInput';
import TextField from '@/components/TextFieldInput';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useThemeColor } from '@/hooks/useThemeColor';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Checkbox } from 'expo-checkbox';
import constants from 'expo-constants';
import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const categories = ['Gaming', 'Coding', 'Podcast', 'Photography'];

export default function CreateScreen() {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('');
    const textColor = useThemeColor({}, 'text');
    const borderColor = useThemeColor({}, 'divider');

    const handleCloseBottomSheet = () => {
        setIsBottomSheetVisible(false);
        bottomSheetRef.current?.close();
    };

    return (
        <ThemedScrollView style={[styles.container, { paddingTop: constants.statusBarHeight + 16 }]}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <KeyboardAvoidingView
                    style={{ flex: 1, marginBottom: 100 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <View style={styles.simpleHeader}>
                        <ThemedText type="subtitle" style={styles.simpleTitle}>
                            Start Your Build
                        </ThemedText>

                        <ThemedText type="body1" style={styles.simpleDescription}>
                            Set up your build project and start sharing the journey
                        </ThemedText>

                        <View style={styles.divider} />
                    </View>

                    <View style={styles.form}>
                        <ImagePicker label="Cover image" />
                        <TextField label="Project Name" color="secondary" placeholder="Eg: Building my Battlestation" />
                        <TextField
                            label="Project description"
                            color="secondary"
                            placeholder="Tell us what you are trying to build?"
                            multiline
                            numberOfLines={8}
                            multilineHeight={100}
                        />
                        <SelectField
                            label="Workspace Category"
                            color="secondary"
                            placeholder="Whats the category of your project?"
                            options={categories.map((category) => ({ label: category, value: category }))}
                            onPress={() => setIsBottomSheetVisible(true)}
                            value={selectedCategory}
                        />
                    </View>

                    <View style={{ marginTop: 32 }}>
                        <Button color="secondary" buttonHeight={48}>
                            Publish
                        </Button>
                    </View>
                </KeyboardAvoidingView>

                <Modal transparent visible={isBottomSheetVisible} animationType="none">
                    <BottomSheet backgroundStyle={{ backgroundColor: 'rgba(0, 0, 0, 1)' }} ref={bottomSheetRef}>
                        <BottomSheetView style={{ paddingBottom: 32 }}>
                            <View style={[styles.bottomSheetHeader, { borderColor }]}>
                                <ThemedText type="subtitle">Workspace Category</ThemedText>
                                <HapticTab onPress={handleCloseBottomSheet}>
                                    <IconSymbol name="xmark" size={20} color={textColor} />
                                </HapticTab>
                            </View>
                            {categories.map((category) => (
                                <HapticTab
                                    style={styles.bottomSheetItem}
                                    key={category}
                                    onPress={() => {
                                        setSelectedCategory(category);
                                        handleCloseBottomSheet();
                                    }}
                                >
                                    <ThemedText type="body1">{category}</ThemedText>
                                    <Checkbox
                                        value={selectedCategory === category}
                                        onValueChange={() => {
                                            setSelectedCategory(category);
                                            handleCloseBottomSheet();
                                        }}
                                        color={category === selectedCategory ? '#ed6c02' : undefined}
                                    />
                                </HapticTab>
                            ))}
                        </BottomSheetView>
                    </BottomSheet>
                </Modal>
            </GestureHandlerRootView>
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    form: {
        gap: 16,
    },
    bottomSheetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
    },
    bottomSheetItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 24,
        paddingVertical: 16,
        justifyContent: 'space-between',
    },
    simpleHeader: {
        paddingBottom: 16,
        gap: 8,
    },

    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },

    simpleTitle: {
        fontWeight: '700',
        fontSize: 22,
    },

    simpleDescription: {
        opacity: 0.8,
        lineHeight: 22,
        marginBottom: 16,
    },

    divider: {
        height: 1,
        backgroundColor: 'rgba(237, 108, 2, 0.2)',
        borderRadius: 1,
    },
});
