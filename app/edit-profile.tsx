import { StyleSheet, View, Text } from 'react-native';
import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';

export default function EditProfile() {
    return (
        <>
            <TopBar opacity={1} title="Edit Profile" canGoBack></TopBar>
            <View style={styles.container}>
                <Text>Edit Profile</Text>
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
});
