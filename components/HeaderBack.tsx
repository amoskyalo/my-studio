import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useRouter } from 'expo-router';
import { View } from 'react-native';

export default function HeaderBack() {
    const router = useRouter();
    const color = useThemeColor({}, 'text');
    const theme = useColorScheme() ?? 'light';
    const dividerColor = useThemeColor({}, 'divider');

    return (
        <View
            style={{
                marginTop: 16,
                paddingHorizontal: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
            }}
        >
            <HapticTab onPress={() => router.back()}>
                <View
                    style={{
                        padding: 12,
                        backgroundColor: theme === 'dark' ? dividerColor : '#fff',
                        borderRadius: 50,
                        shadowColor: '#000',
                        shadowOffset: {
                            width: 0,
                            height: -4,
                        },
                        shadowOpacity: theme === 'dark' ? 0.9 : 0.4,
                        shadowRadius: 16,
                        elevation: 16,
                    }}
                >
                    <IconSymbol name="chevron.left" size={20} color={color} />
                </View>
            </HapticTab>
        </View>
    );
}
