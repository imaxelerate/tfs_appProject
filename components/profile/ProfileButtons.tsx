import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

import { useRouter } from 'expo-router';
import { getAuth, signOut } from 'firebase/auth';

type ProfileProps = {
    label: string;
    icon: React.ReactNode;
    onPress: () => void;
    isLogOut?: boolean;
};

const ProfileButton = ({ label, icon, onPress, isLogOut }: ProfileProps) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
        <View style={styles.contentContainer}>
            {icon}
            <Text style={styles.text}>{label}</Text>
        </View>
    </TouchableOpacity>
);

export const ProfileButtons = () => {

    const router = useRouter();
    const auth = getAuth();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.replace('/onboarding');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <View style={styles.container}>
            <ProfileButton
                label="Edit profile"
                icon={<FontAwesome6 name="user-pen" color="#f3f3f3" size={20} />}
                onPress={() => router.push('/profile/edit-profile')}
            />
            <ProfileButton
                label="Settings"
                icon={<FontAwesome6 name="gear" color="#f3f3f3" size={20} />}
                onPress={() => router.push('/profile/settings')}
            />
            <ProfileButton
                label="Logout"
                icon={<FontAwesome6 name="arrow-right-from-bracket" color="#f3f3f3" size={20} />}
                onPress={handleLogout}
            />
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
    button: {
        alignContent: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#313131',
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
