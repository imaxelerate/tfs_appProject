import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

type TemperatureButtonProps = {
    temperature: number;
    uv: number;
};

export const TemperatureButton = ({ temperature, uv}: TemperatureButtonProps) => {
    return (

        <View style={styles.buttonContainer}>
            <TouchableOpacity
                style={styles.temperatureButton}
            >
                <Text style={styles.buttonText}>{temperature} {'\u00b0'}C</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.temperatureButton}
            >
                <FontAwesome6 name="sun" size={18} color="#F8AF18" />
                <Text style={styles.buttonText}>{uv}</Text>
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
        top: 145,
        left: 28,
    },
    temperatureButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 48,
        height: 48,
        backgroundColor: '#313131',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        borderWidth: 3,
        borderColor: '#F8AF18',
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
        zIndex: 20,
        opacity: 0.8,
    },
    buttonText: {
        fontSize: 12,
        color: '#f3f3f3'
    }
});
