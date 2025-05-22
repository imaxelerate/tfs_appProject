import { useEffect, useState } from 'react';
import { getAuth } from 'firebase/auth';
import { ref, onValue } from 'firebase/database';
import { database } from '~/utils/firebase';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

import { useRouter } from 'expo-router';


const ChangeImageButton = () => (
    <TouchableOpacity style={styles.changeImageButton}>
        <View style={styles.contentContainer}>
            <FontAwesome6 name='add' size={24} color={'#f3f3f3'}/>
        </View>
    </TouchableOpacity>
);

export const ProfileInfo = () => {
    const [userData, setUserData] = useState<{ username: string; name: string,  } | null>(null);

    useEffect(() => {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return;
    
        const userRef = ref(database, `users/${user.uid}`);
    
        const unsubscribe = onValue(userRef, (snapshot) => {
            if (snapshot.exists()) {
                setUserData(snapshot.val());
            }
        });
    
        return () => unsubscribe();
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                    <View style={styles.placeholderImage}>
                        <FontAwesome6 name="user" size={64} color="#313131" />
                    </View>
                <ChangeImageButton/>
            </View>
            <View style={styles.nameContainer}>
                <Text style={styles.nameText}>{userData?.name ?? ''}</Text>
                <Text style={styles.userText}>{userData?.username ?? 'Loading...'}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 336,
        height: 336,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 16,
        gap: 16,
        borderRadius: 16,
        backgroundColor: '#313131',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    imageContainer: {
        position: 'relative',
        width: 180,
        height: 180,
        backgroundColor: '#9d9d9d',
        borderRadius: 16,
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 16,
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    changeImageButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderTopLeftRadius: 16,
        borderBottomRightRadius: 16,
        borderColor: '#f3f3f3',
        borderWidth: 2,
        backgroundColor: '#098FB5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    nameContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    nameText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#f3f3f3',
    },
    userText: {
        fontSize: 16,
        fontWeight: 'medium',
        color: '#f3f3f3',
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
