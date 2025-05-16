import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

type ZoomButtonsProps = {
    onZoomIn: () => void;
    onZoomOut: () => void;
};

export const ZoomButtons = ({ onZoomIn, onZoomOut }: ZoomButtonsProps) => {
    return (

        <View style={styles.buttonContainer}>
            <TouchableOpacity
                style={styles.zoomButton}
                onPress={onZoomIn}
            >
                <Feather name="zoom-in" size={24} color="#f3f3f3" />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.zoomButton}
                onPress={onZoomOut}
            >
                <Feather name="zoom-out" size={24} color="#f3f3f3" />
            </TouchableOpacity>
        </View>

    );
};

const styles = StyleSheet.create({
    buttonContainer: {
        position: 'absolute',
        flex: 1,
        flexDirection: 'column',
        gap: 16,
        top: 205,
        right: 28,
    },
    zoomButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 48,
        height: 48,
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
