import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useState } from 'react'
import { useRouter } from 'expo-router';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { ref, set } from 'firebase/database'


import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '~/utils/firebase';
import { database } from '~/utils/firebase';

type RegisterFormProps = {

};

type RegisterButtonProps = {
    onPress: () => void
};

export const RegisterButton = ({ onPress }: RegisterButtonProps) => {
    return (
        <TouchableOpacity
            style={styles.registerButton}
            onPress={onPress}
        >
            <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
    );
};

export const LoginText = ({ }) => {
    const router = useRouter();

    return (
        <TouchableOpacity
            style={styles.login}
            onPress={() => router.push('/onboarding/login')}
        >
            <Text style={styles.loginText}>Already a member? Login here</Text>
        </TouchableOpacity>
    );
};


export const RegisterForm = ({ }: RegisterFormProps) => {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [focusedInput, setFocusedInput] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleRegister = async () => {

        if (username.length < 3) {
            Toast.show({
                type: 'error',
                text1: 'Username too short',
                text2: 'Username must be at least 3 characters long.',
            });
            return;
        }

        if (name.length === 0) {
            Toast.show({
                type: 'error',
                text1: 'No name found',
                text2: 'Please enter your name',
            });
            return;
        }

        const pattern = /^([a-zA-Z0-9_.-])+@([a-zA-Z0-9_.-])+\.([a-zA-Z])+([a-zA-Z])+/;
        const isValidEmail = pattern.test(email)
        if (!isValidEmail) {
            Toast.show({
                type: 'error',
                text1: 'Invalid email',
                text2: 'Please enter a valid email.',
            });
            return;
        }


        if (password !== confirmPassword) {
            Toast.show({
                type: 'error',
                text1: 'Password mismatch',
                text2: 'The passwords do not match.',
            });
            return;
        }

        if (password.length < 6) {
            Toast.show({
                type: 'error',
                text1: 'Weak password',
                text2: 'Passwords must be at least 6 characters long.',
            });
            return;
        }

        if (!termsAccepted) {
            Toast.show({
                type: 'error',
                text1: 'Terms and conditions',
                text2: 'You must agree to the terms and conditions to register.',
            });
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            await updateProfile(user, { displayName: username });

            await set(ref(database, `users/${user.uid}`), {
                uid: user.uid,
                email: user.email,
                username: username,
                name: name,
                phoneNumber: phoneNumber,
                createdAt: new Date().toISOString(),
              });

            Toast.show({
                type: 'success',
                text1: 'Registration succesful!',
                text2: `Welcome, ${username}!`,
            });
            router.push('/map');
        } catch (error: any) {
            console.error(error);
            if (error.code === 'auth/email-already-in-use') {
                Toast.show({
                    type: 'error',
                    text1: 'Email already in use',
                    text2: 'This email is already registered. Try logging in instead.',
                });
            } else if (error.code === 'auth/invalid-email') {
                Toast.show({
                    type: 'error',
                    text1: 'Invalid email',
                    text2: 'Please enter a valid email adress.',
                });
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Registration error',
                    text2: error.message,
                });
            }
        }

    };


    const inputs = [
        { placeholder: 'Username', value: username, setValue: setUsername, icon: 'user' },
        { placeholder: 'Name', value: name, setValue: setName, icon: 'id-badge' },
        { placeholder: 'Email', value: email, setValue: setEmail, icon: 'envelope', keyboardType: 'email-address' },
        { placeholder: 'Phone Number', value: phoneNumber, setValue: setPhoneNumber, icon: 'phone', keyboardType: 'phone-pad' },
        { placeholder: 'Password', value: password, setValue: setPassword, icon: 'lock', secureTextEntry: !showPassword, isPassword: true, toggleVisibility: () => setShowPassword(!showPassword), isVisible: showPassword },
        { placeholder: 'Confirm Password', value: confirmPassword, setValue: setConfirmPassword, icon: 'lock', secureTextEntry: !showConfirmPassword, isPassword: true, toggleVisibility: () => setShowConfirmPassword(!showConfirmPassword), isVisible: showConfirmPassword },
    ];

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'height' : 'position'}
            style={styles.container}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.container}>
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
                                onFocus={() => setFocusedInput(input.placeholder)}
                                onBlur={() => setFocusedInput('')}
                                style={styles.input}
                                secureTextEntry={input.secureTextEntry}
                                keyboardType={input.keyboardType as any}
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

                    <View style={styles.checkboxWrapper}>
                        <TouchableOpacity onPress={() => setTermsAccepted(!termsAccepted)} style={styles.checkbox}>
                            {termsAccepted ? (
                                <FontAwesome name="check" size={24} color="#f3f3f3" />
                            ) : null}
                        </TouchableOpacity>
                        <Text style={styles.checkboxText}>I agree to the Terms and Conditions</Text>
                    </View>

                    <RegisterButton onPress={handleRegister} />
                    <LoginText />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        borderBottomWidth: 4,
        borderBottomColor: '#D29404',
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
        backgroundColor: '#D29404',
        borderRadius: 12,
    },
    icon: {
        textAlign: 'center',
    },
    input: {
        flex: 1,
        height: 48,
        paddingHorizontal: 8,
        color: '#f3f3f3',
        fontSize: 16,
    },
    eyeIconWrapper: {
        position: 'absolute',
        right: 16,
        zIndex: 10,
    },
    checkboxWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        width: 336,
        marginBottom: 16,
    },
    checkbox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#D29404',
        backgroundColor: '#313131',
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        width: 24,
        height: 24,
        backgroundColor: '#D29404',
        borderRadius: 2,
    },
    checkboxText: {
        color: '#f3f3f3',
        fontSize: 16,
    },
    registerButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#D29404',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
        zIndex: 20,
    },
    registerText: {
        color: '#f3f3f3',
        fontWeight: '600',
        fontSize: 20,
    },
    login: {
        marginTop: 8,
    },
    loginText: {
        color: '#f3f3f3',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 112,
    }
});
