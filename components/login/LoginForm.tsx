import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useState } from 'react';
import { router, useRouter } from 'expo-router';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '~/utils/firebase';

type LoginFormProps = {

};

type LoginButtonProps = {
    onPress: () => void;
};

export const LoginButton = ({ onPress }: LoginButtonProps) => {
    return (
        <TouchableOpacity
            style={styles.loginButton}
            onPress={onPress}
        >
            <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
    );
};

export const RegisterText = ({ }) => {
    const router = useRouter();

    return (
        <TouchableOpacity
            style={styles.register}
            onPress={() => router.push('/onboarding/register')}
        >
            <Text style={styles.registerText}>New to aWAre? Register here</Text>
        </TouchableOpacity>
    );
};


export const LoginForm = ({ }: LoginFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleLogin = async () => {

        const pattern = /^([a-zA-Z0-9_.-])+@([a-zA-Z0-9_.-])+\.([a-zA-Z])+([a-zA-Z])+/;
        const isValidEmail = pattern.test(email)
        if (!isValidEmail) {
            Toast.show({
                type: 'error',
                text1: 'Invalid email',
                text2: 'Please enter a valid email address.',
            });
            return;
        }

        if (password.length < 6) {
            Toast.show({
                type: 'error',
                text1: 'Invalid password',
                text2: 'Password must be at least 6 characters long.',
            });
            return;
        }

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            Toast.show({
                type: 'success',
                text1: 'Login successful',
                text2: `Welcome back, ${user.displayName}!`,
            });
            router.push('/map');
        } catch (error) {
            console.error(error);
            Toast.show({
                type: 'error',
                text1: 'Login failed',
                text2: 'Please check your credentials and try again.',
            });
        }

    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'height' : 'position'}
            style={styles.container}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.inputWrapper}>
                    <View style={styles.iconWrapper}>
                        <FontAwesome name="envelope" size={24} color="#f3f3f3" style={styles.icon} />
                    </View>
                    <TextInput
                        placeholder="Email"
                        placeholderTextColor="#f3f3f350"
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                    />
                </View>

                <View style={styles.inputWrapper}>
                    <View style={styles.iconWrapper}>
                        <FontAwesome name="lock" size={24} color="#f3f3f3" style={styles.icon} />
                    </View>
                    <TextInput
                        placeholder="Password"
                        placeholderTextColor="#f3f3f350"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        style={styles.input}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIconWrapper}>
                        <Ionicons
                            name={showPassword ? 'eye-off' : 'eye'}
                            size={24}
                            color="#f3f3f350"
                        />
                    </TouchableOpacity>
                </View>

                <LoginButton onPress={handleLogin} />
                <RegisterText />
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
        borderBottomColor: '#1ABA87',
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
        backgroundColor: '#1ABA87',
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
    loginButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#1ABA87',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
        zIndex: 20,
    },
    loginText: {
        color: '#f3f3f3',
        fontWeight: '600',
        fontSize: 20,
    },
    register: {
        marginTop: 8,
    },
    registerText: {
        color: '#f3f3f3',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 112,
    }
});
