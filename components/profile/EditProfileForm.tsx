import { View, Text, StyleSheet, TouchableOpacity, TextInput, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router'
import { auth, database } from '~/utils/firebase';
import { ref, onValue, update } from 'firebase/database';
import Toast from 'react-native-toast-message';

export const EditProfileForm = () => {
    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    useEffect(() => {
        const currentUser = auth.currentUser;
        if (currentUser) {
            const userRef = ref(database, `users/${currentUser.uid}`);
            const unsubscribe = onValue(userRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    setUsername(data.username || '');
                    setName(data.name || '');
                    setEmail(data.email || '');
                    setPhoneNumber(data.phoneNumber || '');
                }
                setLoading(false);
            });

            return () => unsubscribe();
        }
    }, []);

    const handleSave = async () => {
        const currentUser = auth.currentUser;
        if (!currentUser) return;

        try {
            await update(ref(database, `users/${currentUser.uid}`), {
                username,
                name,
                email,
                phoneNumber,
            });

            Toast.show({
                type: 'success',
                text1: 'Profile updated',
            });
        } catch (error) {
            console.error(error);
            Toast.show({
                type: 'error',
                text1: 'Error updating profile',
            });
        }
    };

    const inputs = [
        { placeholder: 'Username', value: username, setValue: setUsername, icon: 'user' },
        { placeholder: 'Name', value: name, setValue: setName, icon: 'id-badge' },
        { placeholder: 'Email', value: email, setValue: setEmail, icon: 'envelope', keyboardType: 'email-address' },
        { placeholder: 'Phone Number', value: phoneNumber, setValue: setPhoneNumber, icon: 'phone', keyboardType: 'phone-pad' },
    ];

    if (loading) {
        return <Text style={{ color: '#f3f3f3', marginTop: 20 }}>Loading...</Text>;
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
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
                            keyboardType={input.keyboardType as any}
                        />
                    </View>
                ))}

                <TouchableOpacity
                    style={[styles.saveButton, { backgroundColor: '#6B35B0'}]}
                    onPress={() => router.push('/profile/change-password')}
                >
                    <Text style={styles.saveText}>Change password</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 130,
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
        borderBottomColor: '#098FB5',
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
        backgroundColor: '#098FB5',
        borderRadius: 12,
    },
    input: {
        flex: 1,
        height: 48,
        paddingHorizontal: 8,
        color: '#f3f3f3',
        fontSize: 16,
    },
    saveButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#098FB5',
        marginTop: 32,
    },
    saveText: {
        color: '#f3f3f3',
        fontSize: 20,
    },
});
