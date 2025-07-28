import Button from '@/components/Button';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { useSession } from '@/context/authcontext';
import { StyleSheet } from 'react-native';
export default function AccountScreen() {
    const { signOut } = useSession();

    return (
        <ThemedScrollView style={styles.container}>
            <Button onPress={() => signOut()}>Logout</Button>
        </ThemedScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
});
