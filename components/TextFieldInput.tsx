// TextField.tsx
import { buttonColors } from '@/constants/Colors';
import { useThemeColor } from '@/hooks/useThemeColor';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { ThemedText } from './ThemedText';
type ColorScheme = {
    border: string;
    borderFocused: string;
    label: string;
    labelFocused: string;
};

type TextFieldProps = TextInputProps & {
    label?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    placeholder?: string;
    helperText?: string;
    error?: boolean;
    errorText?: string;
    variant?: 'outlined' | 'filled';
    color?: 'primary' | 'secondary';
    multiline?: boolean;
    numberOfLines?: number;
    multilineHeight?: number;
};

const TextField: React.FC<TextFieldProps> = ({
    label,
    value,
    onChangeText,
    placeholder,
    helperText,
    error = false,
    errorText,
    variant = 'outlined', // Default to 'outlined' for all inputs
    color = 'primary',
    multiline = false,
    numberOfLines = 1,
    multilineHeight = 150,
    ...textInputProps
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const dividerColor = useThemeColor({}, 'divider');
    const textColor = useThemeColor({}, 'text');

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        setIsFocused(false);
    };

    const getColors = (): ColorScheme => {
        if (error) {
            return {
                border: '#f44336',
                borderFocused: '#f44336',
                label: '#f44336',
                labelFocused: '#f44336',
            };
        }

        return {
            border: dividerColor,
            borderFocused: buttonColors[color].main,
            label: textColor,
            labelFocused: buttonColors[color].main,
        };
    };

    const colors: ColorScheme = getColors();

    const getContainerStyle = () => {
        if (variant === 'filled') {
            return [
                styles.container,
                styles.filledContainer,
                {
                    backgroundColor: isFocused ? 'rgba(255, 255, 255, 0.09)' : 'rgba(255, 255, 255, 0.06)',
                    borderBottomColor: isFocused ? colors.borderFocused : colors.border,
                    borderBottomWidth: 1.5,
                },
            ];
        } else {
            return [
                styles.container,
                styles.outlinedContainer,
                {
                    borderColor: isFocused ? colors.borderFocused : colors.border,
                    borderWidth: 1.5,
                },
            ];
        }
    };

    return (
        <View>
            {label && <ThemedText type="body1" style={{ fontWeight: 'semibold' }}>{label}</ThemedText>}
            <View style={getContainerStyle()}>
                <TextInput
                    style={[
                        styles.textInput,
                        variant === 'filled' && styles.filledInput,
                        multiline && { ...styles.multilineInput, height: multilineHeight },
                        { color: textColor },
                    ]}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                    placeholderTextColor={dividerColor}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    {...textInputProps}
                />
            </View>

            {/* Helper Text or Error Text */}
            {(helperText || (error && errorText)) && (
                <Text
                    style={[
                        styles.helperText,
                        error && styles.errorText,
                        { color: error ? '#f44336' : 'rgba(255, 255, 255, 0.6)' },
                    ]}
                >
                    {error && errorText ? errorText : helperText}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        minHeight: 54,
        justifyContent: 'center',
        marginTop: 8,
    },
    outlinedContainer: {
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    filledContainer: {
        borderTopLeftRadius: 8,
        borderTopRightRadius: 4,
        paddingHorizontal: 12,
        paddingTop: 20,
        paddingBottom: 8,
        borderBottomWidth: 1,
    },
    textInput: {
        fontSize: 16,
        paddingVertical: 0,
        paddingHorizontal: 0,
        margin: 0,
        color: '#fff',
        minHeight: 24,
    },
    filledInput: {
        paddingTop: 4,
    },
    multilineInput: {
        textAlignVertical: 'top',
    },
    helperText: {
        fontSize: 12,
        marginTop: 4,
        marginLeft: 0,
        lineHeight: 16,
    },
    errorText: {
        color: '#f44336',
    },
});

export default TextField;