import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

import { useRouter } from 'expo-router';

type ChangeButtonImageProps = {
    icon: React.ReactNode;
};

const ChangeImageButton = ({ icon,  }: ChangeButtonImageProps) => (
    <TouchableOpacity style={styles.button}>
        <View style={styles.contentContainer}>
            {icon}
        </View>
    </TouchableOpacity>
);

export const ProfileImage = () => {

    const router = useRouter();
    return (
        <View style={styles.container}>
            
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 336,
        height: 336,
        flexDirection: 'column',
        gap: 16,
        borderRadius: 16,
        backgroundColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    button: {
        alignContent: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#444',
    },
    contentContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#fff',
        fontSize: 16,
        marginLeft: 10,
    }
});
