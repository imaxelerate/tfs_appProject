import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

import { useRouter } from 'expo-router';

type ProfileProps = {
    label: string;
    icon: React.ReactNode;
    onPress: () => void;
};

const ProfileButton = ({ label, icon, onPress }: ProfileProps) => (
    <TouchableOpacity style={styles.button} onPress={onPress}> 
        {icon}
        <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
);

export const ProfileButtons = () => {

    const router = useRouter();
    return (
        <View style={styles.container}>
            <View style={styles.button}>
                <ProfileButton
                    label="Edit Profile"
                    icon={<FontAwesome6 name="user-pen" color="#f3f3f3" size={20} />}
                    onPress={() => router.push('/edit-profile')}
                />
            </View>
            <View style={styles.button}>
                <ProfileButton
                    label="Settings"
                    icon={<FontAwesome6 name="gear" color="#f3f3f3" size={20} />}
                    onPress={() => router.push('/settings')}
                />
            </View>
            <View style={styles.button}>
                <ProfileButton
                    label="Log Out"
                    icon={<FontAwesome6 name="arrow-right-from-bracket" color="#f3f3f3" size={20} />}
                    onPress={() => console.log('Logging out')}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
      
        width: 336,
        flexDirection: 'column', 
        borderRadius: 16,
        backgroundColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    
    button: {
        flexDirection: 'row', 
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 0, 
        paddingTop: 5,
        borderRadius: 16,
        marginBottom: 20, 
        backgroundColor: '#444', 
    },

    text: {
        color: '#fff',
        fontSize: 16,
        marginLeft: 10, 
    }
});
