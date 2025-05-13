import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type FilterButtonProps = {
    showDialog: boolean;
    setShowDialog: (show: boolean) => void;
};

export const FilterButton = ({ showDialog, setShowDialog }: FilterButtonProps) => {
    return (

        <TouchableOpacity 
            style={styles.postButton}
            onPress={() => setShowDialog(!showDialog)}
        >
            <Ionicons name="layers-sharp" size={24} color="#f3f3f3" />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    postButton: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
        width: 48,
        height: 48,
        top: 140,
        right: 28,
        backgroundColor: '#313131',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
        zIndex: 20,
        opacity: 0.8,
    }
});
