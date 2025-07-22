import { buttonColors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import * as ExpoImagePicker from 'expo-image-picker';
import React from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ThemedText';

type ImagePickerProps = {
    label?: string;
    value?: string | null;
    onImageSelect?: (imageUri: string | null) => void;
    helperText?: string;
    error?: boolean;
    errorText?: string;
    color?: 'primary' | 'secondary';
    height?: number;
    aspectRatio?: number;
    allowsEditing?: boolean;
    quality?: number;
};

const ImagePicker: React.FC<ImagePickerProps> = ({
    label,
    value,
    onImageSelect,
    helperText,
    error = false,
    errorText,
    color = 'secondary',
    height = 175,
    aspectRatio = 16 / 9,
    allowsEditing = true,
    quality = 0.8,
}) => {
    const getColors = () => {
        if (error) {
            return {
                border: '#f44336',
                borderFocused: '#f44336',
                label: '#f44336',
                labelFocused: '#f44336',
            };
        }

        return {
            border: 'rgba(255, 255, 255, 0.3)',
            borderFocused: buttonColors[color].dark,
            label: 'rgba(255, 255, 255, 0.7)',
            labelFocused: buttonColors[color].main,
        };
    };

    const colors = getColors();

    const requestPermission = async () => {
        const { status } = await ExpoImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Required', 'Sorry, we need camera roll permissions to select images.', [
                { text: 'OK' },
            ]);
            return false;
        }
        return true;
    };

    const selectImage = async () => {
        const hasPermission = await requestPermission();
        if (!hasPermission) return;

        try {
            const result = await ExpoImagePicker.launchImageLibraryAsync({
                mediaTypes: ExpoImagePicker.MediaTypeOptions.Images,
                allowsEditing,
                aspect: aspectRatio ? [aspectRatio * 100, 100] : undefined,
                quality,
            });

            if (!result.canceled && result.assets[0]) {
                onImageSelect?.(result.assets[0].uri);
            }
        } catch (error) {
            console.error('Failed to select image:', error);
        }
    };

    const removeImage = () => {
        Alert.alert('Remove Image', 'Are you sure you want to remove this image?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Remove',
                style: 'destructive',
                onPress: () => onImageSelect?.(null),
            },
        ]);
    };

    const containerStyle = [
        styles.container,
        {
            height,
            borderColor: colors.borderFocused,
            borderWidth: 1,
        },
        value && styles.containerWithImage,
    ];

    return (
        <View>
            {label && (
                <ThemedText type="body1" style={{ fontWeight: 'semibold' }}>
                    {label}
                </ThemedText>
            )}

            <TouchableOpacity style={containerStyle} onPress={value ? undefined : selectImage} activeOpacity={0.7}>
                {value ? (
                    <>
                        <Image source={{ uri: value }} style={styles.imagePreview} />
                        <View style={styles.imageOverlay}>
                            <TouchableOpacity style={styles.overlayButton} onPress={selectImage}>
                                <Ionicons name="camera" size={20} color="#fff" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.overlayButton} onPress={removeImage}>
                                <Ionicons name="trash" size={20} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    </>
                ) : (
                    <View style={styles.placeholderContent}>
                        <Ionicons name="camera" size={28} color="#e65100" style={styles.placeholderIcon} />
                        <Text style={styles.placeholderText}>Add Image</Text>
                        <Text style={styles.placeholderSubtext}>Tap to select from gallery or camera</Text>
                    </View>
                )}
            </TouchableOpacity>

            {/* Helper Text or Error Text */}
            {(helperText || (error && errorText)) && (
                <Text style={[styles.helperText, { color: error ? '#f44336' : 'rgba(255, 255, 255, 0.6)' }]}>
                    {error && errorText ? errorText : helperText}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 8,
        borderStyle: 'dashed',
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        overflow: 'hidden',
        position: 'relative',
        marginTop: 8,
    },
    containerWithImage: {
        borderStyle: 'solid',
        backgroundColor: 'transparent',
    },
    placeholderContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    placeholderIcon: {
        marginBottom: 8,
    },
    placeholderText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#e65100',
        marginBottom: 4,
    },
    placeholderSubtext: {
        fontSize: 12,
        color: '#e65100',
        textAlign: 'center',
    },
    imagePreview: {
        width: '100%',
        height: '100%',
        borderRadius: 4,
    },
    imageOverlay: {
        position: 'absolute',
        top: 8,
        right: 8,
        flexDirection: 'row',
        gap: 8,
    },
    overlayButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        borderRadius: 20,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    helperText: {
        fontSize: 12,
        marginTop: 4,
        marginLeft: 0,
        lineHeight: 16,
    },
});

export default ImagePicker;
