import Button from '@/components/Button';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useSession } from '@/context/authcontext';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

export default function AccountScreen() {
    const { signOut, profile } = useSession();
    const backgroundColor = useThemeColor({}, 'background');
    const borderColor = useThemeColor({}, 'divider');
    const textColor = useThemeColor({}, 'text');

    return (
        <ParallaxScrollView
            headerImage={
                <View style={styles.header_image_container}>
                    <Image
                        style={{ height: 120, width: '100%' }}
                        source="https://i.pinimg.com/1200x/ce/f8/d5/cef8d5005432e33e5ca8d1472bfa89a5.jpg"
                    />
                    <View style={styles.icon_container}>
                        <IconSymbol name="camera" size={24} color={textColor} />
                    </View>
                </View>
            }
            headerHeight={120}
        >
            <View style={styles.profile_container}>
                <View style={styles.profile_icon_container}>
                    <View style={[styles.profile_icon, { backgroundColor: 'rgba(0, 0, 0, 1)' }]}>
                        <Image
                            style={{ height: '100%', width: '100%', borderRadius: 50 }}
                            source="https://i.pinimg.com/1200x/ce/f8/d5/cef8d5005432e33e5ca8d1472bfa89a5.jpg"
                        />
                        <View style={styles.icon_container}>
                            <IconSymbol name="camera" size={24} color={textColor} />
                        </View>
                    </View>
                </View>
                <Button
                    size="small"
                    onPress={() => {
                        console.log('Hey');
                        // signOut();
                    }}
                >
                    Edit profile
                </Button>
            </View>

            <View style={{ paddingHorizontal: 16 }}>
                <ThemedText type="subtitle">{profile?.firstName + ' ' + profile?.lastName}</ThemedText>
                <ThemedText type="body1" style={{ opacity: 0.8 }}>
                    {profile?.bio}
                </ThemedText>

                <View>{/* Links icon */}</View>
            </View>
            {/* <Button onPress={() => signOut()}>Logout</Button> */}
        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    header_image_container: {
        height: '100%',
        width: '100%',
        backgroundColor: 'rgba(0, 0, 0, 1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    profile_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 16,
    },

    profile_icon_container: {
        position: 'relative',
        height: 20,
    },

    profile_icon: {
        position: 'absolute',
        top: -50,
        left: 0,
        height: 80,
        width: 80,
        borderRadius: 50,
        overflow: 'hidden',
        zIndex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    icon_container: {
        position: 'absolute',
        top: 0,
        right: 0,
        left: 0,
        bottom: 0,
        height: '100%',
        width: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
