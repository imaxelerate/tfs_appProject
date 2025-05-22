import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';

export default function NotificationHandler() {
  const router = useRouter();

  useEffect(() => {
    //Listens for when the user taps a notification
    const subscription = Notifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data as Record<string, any>;;
      const screen = data?.screen || data?.data?.screen;

      console.log('Notification data:', data);
      console.log('Screen value:', screen);

      if (screen === 'warnings') {
        router.push({
            pathname: '/warnings',

            });
      }
    });

    return () => subscription.remove();
  }, []);

  return null;
}