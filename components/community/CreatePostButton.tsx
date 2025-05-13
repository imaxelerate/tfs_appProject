import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

type CreatePostButtonProps = {
};

export const CreatePostButton = () => {
    return (

        <TouchableOpacity style={styles.postButton}>
            <View style={styles.buttonContainer}>
                <FontAwesome6 name="add" size={24} color="#f3f3f3" />
                <Text style={styles.postButtonText}>Create Post</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    postButton: {
        flexDirection: 'column',
        alignContent: 'center',
        justifyContent: 'center',
        width: 220,
        height: 48,
        bottom: 100,
        backgroundColor: '#106681',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
        zIndex: 20,
    },
    buttonContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    postButtonText: {
        color: '#f3f3f3',
        fontSize: 16
    }
});
