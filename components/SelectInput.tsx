import { buttonColors } from '@/constants/Colors';
import { useThemeColor } from '@/hooks/useThemeColor';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ThemedText';
import { IconSymbol } from './ui/IconSymbol';

type ColorScheme = {
    border: string;
    borderFocused: string;
    label: string;
    labelFocused: string;
};

export type SelectOption = {
    label: string;
    value: string | number;
};

type SelectFieldProps = {
    label?: string;
    value?: string | number;
    onPress?: () => void;
    placeholder?: string;
    helperText?: string;
    error?: boolean;
    errorText?: string;
    variant?: 'outlined' | 'filled';
    color?: 'primary' | 'secondary';
    options?: SelectOption[];
    selectedOption?: SelectOption;
    disabled?: boolean;
};

const SelectField: React.FC<SelectFieldProps> = ({
    label,
    value,
    onPress,
    placeholder = 'Select an option',
    helperText,
    error = false,
    errorText,
    variant = 'outlined',
    color = 'primary',
    options = [],
    selectedOption,
    disabled = false,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const dividerColor = useThemeColor({}, 'divider');
    const textColor = useThemeColor({}, 'text');

    const handlePress = () => {
        if (!disabled && onPress) {
            setIsFocused(true);
            onPress();
            setTimeout(() => setIsFocused(false), 200);
        }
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

        if (disabled) {
            return {
                border: 'rgba(255, 255, 255, 0.3)',
                borderFocused: 'rgba(255, 255, 255, 0.3)',
                label: 'rgba(255, 255, 255, 0.5)',
                labelFocused: 'rgba(255, 255, 255, 0.5)',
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
                disabled && styles.disabledContainer,
            ];
        } else {
            return [
                styles.container,
                styles.outlinedContainer,
                {
                    borderColor: isFocused ? colors.borderFocused : colors.border,
                    borderWidth: 1.5,
                },
                disabled && styles.disabledContainer,
            ];
        }
    };

    const getDisplayValue = () => {
        if (selectedOption) {
            return selectedOption.label;
        }
        if (value !== undefined && value !== null) {
            const option = options.find((opt) => opt.value === value);
            return option ? option.label : String(value);
        }
        return '';
    };

    const displayValue = getDisplayValue();

    return (
        <View>
            {label && (
                <ThemedText
                    type="body1"
                    style={[{ fontWeight: 'semibold' }, { color: disabled ? colors.label : textColor, opacity: 0.5 }]}
                >
                    {label}
                </ThemedText>
            )}

            <TouchableOpacity
                style={getContainerStyle()}
                onPress={handlePress}
                disabled={disabled}
                activeOpacity={disabled ? 1 : 0.7}
            >
                <View style={styles.inputContainer}>
                    <Text
                        style={[
                            styles.displayText,
                            variant === 'filled' && styles.filledInput,
                            {
                                color: displayValue
                                    ? disabled
                                        ? 'rgba(255, 255, 255, 0.5)'
                                        : textColor
                                    : dividerColor,
                            },
                        ]}
                    >
                        {displayValue || placeholder}
                    </Text>

                    <IconSymbol name="chevron.down" size={16} color={textColor} style={[styles.arrowIcon]} />
                </View>
            </TouchableOpacity>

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
        minHeight: 48,
        justifyContent: 'center',
        marginTop: 8,
    },
    outlinedContainer: {
        borderRadius: 50,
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
    disabledContainer: {
        opacity: 0.6,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 20,
    },
    displayText: {
        fontSize: 16,
        flex: 1,
        paddingVertical: 0,
        paddingHorizontal: 0,
        margin: 0,
        color: '#fff',
        minHeight: 20,
        textAlignVertical: 'center',
    },
    filledInput: {
        paddingTop: 4,
    },
    arrowIcon: {
        marginLeft: 8,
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

export default SelectField;
