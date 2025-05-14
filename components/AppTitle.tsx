import { StyleSheet, Text, TouchableOpacity} from 'react-native';
import { useRouter } from 'expo-router'



export const AppTitle = () => {

    const router = useRouter();
    return (
        <TouchableOpacity 
            style={styles.titleButton}
            onPress={() => router.push('/')}
        >
            <Text style={styles.appTitle}>aWAre</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    titleButton: {
        position: 'absolute',
        top: 80,
        left: '50%',
        transform: [{ translateX: '-50%' }],
        padding:8,
        marginBottom: 8,
        zIndex: 20,
    },
    appTitle: {
        color: '#F3F3F3',
        textAlign: 'center',
        fontSize: 64,
        fontStyle: 'normal',
        fontWeight: 800,
        letterSpacing: -3.2,
    },
});
