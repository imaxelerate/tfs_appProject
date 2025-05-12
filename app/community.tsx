import { StyleSheet, View, Text } from 'react-native';
import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';

import { CommunityTabs } from '~/components/community/CommunityTabs';

export default function Community() {
    return (
        <>
            <TopBar opacity={1} title="Community"></TopBar>
            <View style={styles.container}>
                <Text>Community</Text>
                <CommunityTabs></CommunityTabs>
            </View>
            <BottomNavBar />
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#1a1a1a',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16
    },
});
