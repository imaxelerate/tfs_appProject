import { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { BottomFade } from '~/components/BottomFade';
import { BottomNavBar } from '~/components/BottomNavBar';
import { CurrentLocation } from '~/components/community/CurrentLocation';
import { usePushNotifications } from '~/components/notifications/usePushNotifications';
import { TopBar } from '~/components/TopBar';
import { LocationWarnings, WarningData, dummyData} from '~/components/warnings/LocationWarnings';
import { TripWarnings } from '~/components/warnings/TripWarnings';
import { WarningTabs } from '~/components/warnings/WarningTabs';



export default function Warnings() {
  const [activeTab, setActiveTab] = useState('Warnings');
  const [activeNotification, setActiveNotification] = useState<WarningData | null>(null);

  const onNotificationResponse = (data: any) => {
    const newActiveNotification: WarningData = {
      location: data.location || 'Unknown location',
      postedAgo: data.postedAgo || 'Just now',
      state: data.state || 'Warning',
      risk: data.risk || 'Unknown risk',
      riskIconType: data.riskIcon || 'alert',
    };
    setActiveNotification(newActiveNotification);
    setActiveTab('Warnings'); 
  };

  const { expoPushToken, notifications = [] } = usePushNotifications(onNotificationResponse);


  useEffect(() => {
    if (notifications.length === 0) {
      setActiveNotification(null);
      return;
    }

    const latestNotif = notifications[notifications.length - 1];
    const data = latestNotif.request.content.data || {};

    const newWarning: WarningData = {
      location: typeof data.location === 'string' ? data.location : 'Unknown location',
      postedAgo: typeof data.postedAgo === 'string' ? data.postedAgo : 'Just now',
      state: typeof data.state === 'string' ? data.state : 'Warning',
      risk: typeof data.risk === 'string' ? data.risk : 'Unknown risk',
      riskIconType: typeof data.riskIcon === 'string' ? data.riskIcon : 'alert',
    };

    setActiveNotification(newWarning);

    const timer = setTimeout(() => {
      setActiveNotification(null);
    }, 20000);

    return () => clearTimeout(timer);
  }, [notifications]);

  const combinedWarnings = activeNotification ? [activeNotification, ...dummyData] : dummyData;

  return (
    <>
      <TopBar opacity={1} title="Warnings" />
      <View style={styles.container}>
        <WarningTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 'Warnings' && (
          <>
            <LocationWarnings warnings={combinedWarnings} />
            <BottomFade />
          </>
        )}
        {activeTab === 'Trip warnings' && <TripWarnings />}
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
        paddingTop: 150,
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 16
    },
});
