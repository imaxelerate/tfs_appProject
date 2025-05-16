import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome6, Ionicons } from '@expo/vector-icons';

type MapPinProps = {
    color?: string;
    icon: React.ReactNode;
};

export const MapPin = ({ icon }: MapPinProps) => {
    return (

        <View 
            style={styles.pinContainer}
        >
            <FontAwesome6 name="location-pin" size={48} color="#1a1a1a" />
            <View style={styles.iconContainer}>
                {icon}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    pinContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 64,
        height: 64,
    },
    iconContainer: {
        position: 'absolute',
        top: 4,
        width: 48,
        height: 48,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    }
});
