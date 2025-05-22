import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';
import { auth } from '~/utils/firebase';
import Toast from 'react-native-toast-message';
import { useRouter } from 'expo-router';
import { FontAwesome, Ionicons } from '@expo/vector-icons';

import { TopBar } from '~/components/TopBar';

export default function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');;

    const [currentVisible, setCurrentVisible] = useState(false);
    const [newVisible, setNewVisible] = useState(false);
    const [confirmVisible, setConfirmVisible] = useState(false);

    const router = useRouter();

    const handleChangePassword = async () => {
        const user = auth.currentUser;
        if (!user || !user.email) return;

        try {
            const credential = EmailAuthProvider.credential(user.email, currentPassword);
            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, newPassword);

            Toast.show({ type: 'success', text1: 'Password updated!' });
            router.back();
        } catch (error) {
            console.error(error);
            Toast.show({ type: 'error', text1: 'Error changing password', text2: String(error.message) });
        }
    };

    const inputs = [
        {
            placeholder: 'Current password',
            value: currentPassword,
            setValue: setCurrentPassword,
            icon: 'lock',
            isPassword: true,
            isVisible: currentVisible,
            toggleVisibility: () => setCurrentVisible(!currentVisible),
        },
        {
            placeholder: 'New password',
            value: newPassword,
            setValue: setNewPassword,
            icon: 'lock',
            isPassword: true,
            isVisible: newVisible,
            toggleVisibility: () => setNewVisible(!newVisible),

        },
        {
            placeholder: 'Confirm new password',
            value: confirmPassword,
            setValue: setConfirmPassword,
            icon: 'lock',
            secureTextEntry: true,
            isPassword: true,
            isVisible: confirmVisible,
            toggleVisibility: () => setConfirmVisible(!confirmVisible),
        },
    ];

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <TopBar opacity={1} title="Edit profile" canGoBack />
            <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
                {inputs.map((input, index) => (
                    <View style={styles.inputWrapper} key={index}>
                        <View style={styles.iconWrapper}>
                            <FontAwesome name={input.icon as any} size={24} color="#f3f3f3" />
                        </View>
                        <TextInput
                            placeholder={input.placeholder}
                            placeholderTextColor="#f3f3f350"
                            value={input.value}
                            onChangeText={input.setValue}
                            style={styles.input}
                            secureTextEntry={input.isPassword && !input.isVisible}
                        />
                        {input.isPassword && (
                            <TouchableOpacity onPress={input.toggleVisibility} style={styles.eyeIconWrapper}>
                                <Ionicons
                                    name={input.isVisible ? 'eye-off' : 'eye'}
                                    size={24}
                                    color="#f3f3f350"
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                ))}

                <TouchableOpacity style={styles.saveButton} onPress={handleChangePassword}>
                    <Text style={styles.saveText}>Save new password</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1a1a1a',
        paddingTop: 145,
    },
    scrollContainer: {
        flexGrow: 1,
        alignItems: 'center',
        paddingTop: 15,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        borderBottomWidth: 4,
        borderBottomColor: '#6B35B0',
        backgroundColor: '#313131',
        borderRadius: 16,
        width: 336,
        height: 48,
    },
    iconWrapper: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#6B35B0',
        borderRadius: 12,
    },
    input: {
        flex: 1,
        height: 48,
        paddingHorizontal: 8,
        color: '#f3f3f3',
        fontSize: 16,
    },
    eyeIconWrapper: {
        paddingHorizontal: 12,
    },
    saveButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#6B35B0',
        marginTop: 32,
    },
    saveText: {
        color: '#f3f3f3',
        fontSize: 20,
    },
});
