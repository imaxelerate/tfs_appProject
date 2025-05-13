import { StyleSheet, View, Text } from 'react-native';
import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';

export default function Warnings() {
    return (
        <>
            <TopBar opacity={1} title="Warnings"></TopBar>
            <View style={styles.container}>
                <Text>Warnings</Text>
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
