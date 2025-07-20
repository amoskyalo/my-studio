import Button from '@/components/Button';
import ImagePicker from '@/components/ImagePicker';
import TextField from '@/components/TextFieldInput';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import constants from 'expo-constants';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
export default function CreateScreen() {
    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ThemedScrollView style={[styles.container, { paddingTop: constants.statusBarHeight + 16 }]}>
                <View style={styles.form}>
                    <ImagePicker label="Cover Image" />
                    <TextField label="Project Name" color="secondary" placeholder="Whats the name of your project?" />
                    <TextField
                        label="Project Description"
                        color="secondary"
                        placeholder="Tell us what you are trying to build?"
                        multiline
                        numberOfLines={8}
                    />
                    <TextField label="Category" color="secondary" placeholder="Whats the category of your project?" />
                </View>

                <View style={{ marginTop: 32 }}>
                    <Button color="secondary" buttonHeight={48}>Save</Button>
                </View>
            </ThemedScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    form: {
        gap: 16,
    },
});
