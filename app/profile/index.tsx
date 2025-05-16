import { StyleSheet, View, Text, Image } from 'react-native';

import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';

import { ProfileImage } from '~/components/profile/ProfileImage'
import { ProfileButtons } from '~/components/profile/ProfileButtons';
import { DeleteAccount } from '~/components/profile/DeleteAccount';

export default function Profile() {
    return (
        <>
            <TopBar opacity={1} title="Profile"></TopBar>
            <View style={styles.container}>
                <ProfileImage />
                <ProfileButtons></ProfileButtons>
                <DeleteAccount></DeleteAccount>
            </View>
            <BottomNavBar />
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#1a1a1a',
        paddingTop: 145,
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 16
    },
    imageContainer: {
        width: 336,
        height: 336,
    }
});
