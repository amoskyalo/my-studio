import { buttonColors } from '@/constants/Colors';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Animated, Pressable, PressableProps, StyleSheet, View } from 'react-native';
import { ThemedText } from './ThemedText';

type ButtonProps = PressableProps & {
    children: React.ReactNode;
    color?: 'primary' | 'secondary';
    variant?: 'contained' | 'outlined';
    startIcon?: React.ReactNode;
    buttonHeight?: number;
};

export default function Button(props: Readonly<ButtonProps>) {
    const { children, color = 'primary', variant = 'contained', startIcon, buttonHeight = 36, ...rest } = props;
    const animatedValue = new Animated.Value(0);
    const secondaryColor = useThemeColor({}, 'textSecondary');

    const handlePressIn = () => {
        Animated.timing(animatedValue, {
            toValue: 1,
            duration: 100,
            useNativeDriver: false,
        }).start();
    };

    const handlePressOut = () => {
        Animated.timing(animatedValue, {
            toValue: 0,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const getButtonStyle = () => {
        const baseStyle = [styles.buttonContainer];

        if (variant === 'contained') {
            const backgroundColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [buttonColors[color].dark, buttonColors[color].main],
            });

            return [...baseStyle, styles.contained, { backgroundColor, paddingVertical: 8, minHeight: buttonHeight }];
        } else {
            const borderColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [buttonColors[color].dark, secondaryColor],
            });

            const backgroundColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: ['transparent', `${buttonColors[color].dark}08`], // 8% opacity
            });

            return [
                ...baseStyle,
                styles.outlined,
                {
                    borderColor,
                    backgroundColor,
                    paddingVertical: 7,
                    minHeight: buttonHeight,
                },
            ];
        }
    };

    const getTextStyle = () => {
        if (variant === 'contained') {
            return styles.containedText;
        } else {
            return [styles.outlinedText, { color: secondaryColor }];
        }
    };

    const getIconStyle = () => {
        if (variant === 'contained') {
            return styles.containedIcon;
        } else {
            return [styles.outlinedIcon, { color: buttonColors[color].dark }];
        }
    };

    return (
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} {...rest}>
            <Animated.View style={getButtonStyle()}>
                <View style={styles.buttonContent}>
                    {startIcon && (
                        <View style={[styles.iconContainer, getIconStyle()]}>
                            {startIcon}
                        </View>
                    )}
                    <ThemedText type="body1" style={getTextStyle()}>
                        {children}
                    </ThemedText>
                </View>
            </Animated.View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',

        flex: 1,
        width: '100%',
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        marginRight: 8,
    },
    contained: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
    },
    outlined: {
        borderWidth: 1,
        backgroundColor: 'transparent',
    },
    containedText: {
        color: '#ffffff',
        fontSize: 16,
    },
    outlinedText: {
        fontSize: 16,
    },
    containedIcon: {
        // Icon inherits white color for contained buttons
    },
    outlinedIcon: {
        // Icon gets the button color for outlined buttons
    },
});