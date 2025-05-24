import {useState} from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';

import { CommunityTabs } from '~/components/community/CommunityTabs';
import { CurrentLocation } from '~/components/community/CurrentLocation';
import { CommunityPosts } from '~/components/community/CommunityPosts';
import { SavedLocations } from '~/components/community/SavedLocations';
import { CreatePostButton } from '~/components/community/CreatePostButton';
import { PostModal } from '~/components/community/PostModal';
import { BottomFade } from '~/components/BottomFade';
 
export default function Community() {
    const [activeTab, setActiveTab] = useState('Current location');
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <TopBar opacity={1} title="Communities"></TopBar>
            <View style={styles.container}>
                <CommunityTabs activeTab={activeTab} setActiveTab={setActiveTab} />

                {activeTab === 'Current location' && 
                    <>
                        <CurrentLocation /> 
                        <CommunityPosts />
                        <CreatePostButton onPress={() => setShowModal(true)} />
                        <PostModal visible={showModal} onClose={() => setShowModal(false)} />
                        <BottomFade></BottomFade>
                    </>
                }
                {activeTab === 'Saved locations' && <SavedLocations />}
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
});
