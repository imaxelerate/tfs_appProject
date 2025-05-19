import { useEffect, useState, useRef } from "react";

import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

import Constants from "expo-constants";

import { Platform } from "react-native";
import { EventSubscription } from "expo-modules-core"; 


export interface PushNotificationState {

    notification?: Notifications.Notification;
    expoPushToken?: Notifications.ExpoPushToken;
}

 /* Set up handler*/
export const usePushNotifications = () : PushNotificationState => {
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldPlaySound: false,
            shouldShowBanner: true, 
            shouldSetBadge: false,
            shouldShowList: true,
        }),
    });


    const [notification, setNotification] = useState<
        Notifications.Notification | undefined
        >();
    
    const [expoPushToken, setExpoPushToken] = useState<
        Notifications.ExpoPushToken | undefined
        >();

    const notificationListener = useRef<EventSubscription | null>(null);
    const responseListener     = useRef<EventSubscription | null>(null);


    /* Ask OS for permissions then return expo token */
    async function registerForPushNotificationsAsync() {
        let token;

        if(Device.isDevice){
            const {status: existingStatus} = 
                await Notifications.getPermissionsAsync();
            

            let finalStatus = existingStatus;

            if(existingStatus !== "granted" ) {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }

            if(finalStatus !== "granted" ) {
                alert("Failed to get push token");
                alert("Permission for notifications was denied");
                return; 
            }

            try {
                const token = await Notifications.getExpoPushTokenAsync({
                    projectId: Constants.expoConfig?.extra?.eas?.projectId,
                });
                console.log("Expo push token received:", token);
                return token;
            } catch (e) {
                console.error("Error getting push token:", e);
            }

            if (Platform.OS === "android") {
                await Notifications.setNotificationChannelAsync("default", {
                    name: "default",
                    importance: Notifications.AndroidImportance.MAX,
                    vibrationPattern: [0 , 250, 250, 250],
                    lightColor: "#FF231F7C",
                });
                }
            
        
        }else{
            console.log("ERROR: Use physical device")
        } 
    }

    //const isMounted = useRef(true);

    useEffect(() => {
        registerForPushNotificationsAsync().then((token) => {
            console.log("Token in useEffect:", token);
            setExpoPushToken(token);
        });

        notificationListener.current = 
            Notifications.addNotificationReceivedListener((notification) => {
                setNotification(notification);
            });
        responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
            console.log(response);
             console.log('Notification response:', JSON.stringify(response, null, 2));
        });

        return() => {
            notificationListener.current?.remove();
            responseListener.current?.remove();    
        };

    }, []);

    return {
    expoPushToken,
    notification,

    }
};



