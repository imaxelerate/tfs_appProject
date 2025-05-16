import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

import { useRouter } from 'expo-router';

export const DeleteAccount = () => {

    const router = useRouter();
    return (
        <View style={styles.container}>
            <TouchableOpacity>
                <Text style={styles.text}>Delete account</Text>
            </TouchableOpacity>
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
    }
});
