import { StyleSheet, View, Text, Image } from 'react-native';

import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';

import { ProfileButtons } from '~/components/profile/ProfileButtons';

export default function Profile() {
    return (
        <>
            <TopBar opacity={1} title="Profile"></TopBar>
            <View style={styles.container}>
                <Text>Profile</Text>
                <Image
                    source={require('../assets/profile-pic.jpg')}
                    style={styles.profileImage}
                />
                <ProfileButtons></ProfileButtons>
            </View>
            <BottomNavBar />
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
    },

    profileImage: {
        width: 200,
        height: 200,
        marginBottom: 24,
        borderRadius: 16,

      }
});
