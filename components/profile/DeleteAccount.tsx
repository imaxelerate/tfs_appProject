import { TouchableOpacity, Text, StyleSheet, View, Modal, Pressable } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { useState } from 'react';
import { getAuth, deleteUser } from 'firebase/auth';

import { useRouter } from 'expo-router';

export const DeleteAccount = () => {

    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();
    const auth = getAuth();

    const handleDelete = async () => {
        const user = auth.currentUser;
        if (!user) return;

        try {
            await deleteUser(user);
            setModalVisible(false);
            router.replace('/onboarding');
        } catch (error) {
            console.error('Error deleting account:', error);
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Text style={styles.text}>Delete account</Text>
            </TouchableOpacity>

            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Are you sure you want to delete your account?</Text>
                        <View style={styles.buttonRow}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelText}>No</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.confirmButton]}
                                onPress={handleDelete}
                            >
                                <Text style={styles.confirmText}>Yes</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 336,
        flexDirection: 'column',
        gap: 16,
        borderRadius: 16,
        backgroundColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    text: {
        color: '#BA1A1A',
        fontSize: 16,
        marginLeft: 10,
        textAlign: 'center',
        textDecorationLine: 'underline',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: 288,
        backgroundColor: '#313131',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
    },
    modalText: {
        color: '#f3f3f3',
        fontSize: 18,
        marginBottom: 24,
        textAlign: 'center',
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 20,
    },
    modalButton: {
        width: 96,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
    },
    cancelButton: {
        backgroundColor: '#1a1a1a',
    },
    confirmButton: {
        backgroundColor: '#BA1A1A',
    },
    cancelText: {
        color: '#f3f3f3',
        fontSize: 16,
    },
    confirmText: {
        color: '#f3f3f3',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
