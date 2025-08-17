import { buttonColors } from '@/constants/Colors';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ActivityIndicator, Animated, Pressable, PressableProps, StyleSheet, View } from 'react-native';
import { ThemedText } from './ThemedText';

type ButtonProps = PressableProps & {
    children: React.ReactNode;
    color?: 'primary' | 'secondary';
    variant?: 'contained' | 'outlined';
    startIcon?: React.ReactNode;
    buttonHeight?: number;
    size?: 'small' | 'medium' | 'large';
    loading?: boolean;
    buttonPadding?: number;
};

export default function Button(props: Readonly<ButtonProps>) {
    const {
        children,
        buttonHeight,
        color = 'secondary',
        variant = 'contained',
        startIcon,
        size = 'large',
        loading = false,
        buttonPadding = size === 'small' ? 16 : size === 'medium' ? 12 : 16,
        ...rest
    } = props;
    const animatedValue = new Animated.Value(0);
    const secondaryColor = useThemeColor({}, 'textSecondary');
    const textColor = useThemeColor({}, 'text');

    const height = size === 'small' ? 38 : size === 'medium' ? 40 : 48;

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
        const baseStyle = [
            styles.buttonContainer,
            {
                // borderRadius: size === 'small' ? 50 : 6,
                borderRadius: 50,
                minHeight: buttonHeight ?? height,
                height: buttonHeight ?? height,
                paddingHorizontal: buttonPadding,
            },
        ];

        if (variant === 'contained') {
            const backgroundColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [buttonColors[color].dark, buttonColors[color].main],
            });

            return [...baseStyle, styles.contained, { backgroundColor }];
        } else {
            const borderColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [buttonColors[color].dark, secondaryColor],
            });

            const backgroundColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: ['transparent', `${buttonColors[color].dark}08`],
            });

            return [
                ...baseStyle,
                styles.outlined,
                {
                    borderColor,
                    backgroundColor,
                },
            ];
        }
    };

    const getTextStyle = () => {
        if (variant === 'contained') {
            return styles.containedText;
        } else {
            return { color: secondaryColor };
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
        <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={{ height: buttonHeight ?? height }}
            {...rest}
        >
            <Animated.View style={getButtonStyle()}>
                <View style={styles.buttonContent}>
                    {startIcon && <View style={[styles.iconContainer, getIconStyle()]}>{startIcon}</View>}
                    <ThemedText
                        type={size === 'small' ? 'caption' : size === 'medium' ? 'body2' : 'body1'}
                        style={[getTextStyle(), { fontWeight: '500' }]}
                    >
                        {loading ? <ActivityIndicator size="small" color={textColor} /> : children}
                    </ThemedText>
                </View>
            </Animated.View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {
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
    },
    containedIcon: {},
    outlinedIcon: {},
});
