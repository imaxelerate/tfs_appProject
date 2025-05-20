import { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { BottomFade } from '~/components/BottomFade';
import { BottomNavBar } from '~/components/BottomNavBar';
import { CurrentLocation } from '~/components/community/CurrentLocation';
import { usePushNotifications } from '~/components/notifications/usePushNotifications';
import { TopBar } from '~/components/TopBar';
import { LocationWarnings } from '~/components/warnings/LocationWarnings';
import { TripWarnings } from '~/components/warnings/TripWarnings';
import { WarningTabs } from '~/components/warnings/WarningTabs';

export default function Warnings() {
    

     const [activeTab, setActiveTab] = useState('Warnings');

     const { expoPushToken, notification } = usePushNotifications();
     const data = JSON.stringify(notification, undefined, 2);
     
    return (
        <>
            <TopBar opacity={1} title="Warnings"></TopBar>
            <View style={styles.container}>
        
                <View style={styles.container}>
                                <WarningTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                
                                {activeTab === 'Warnings' && 
                                    <>   
                                    
                                        <LocationWarnings></LocationWarnings>
                        
                                        <BottomFade></BottomFade>
                                    </>
                                }
                                {activeTab === 'Trip warnings' && <TripWarnings></TripWarnings>}
                            </View>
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
        paddingTop: 80,
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 16
    },
});
