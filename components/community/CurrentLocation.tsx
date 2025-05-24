import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import * as Location from 'expo-location';

type ButtonProps = {
    title: string;
    icon: React.ReactNode;
    saveIcon: React.ReactNode;
};

const CommunityLocation = ({ title,icon, saveIcon }: ButtonProps) => (
    <View style={styles.locationContainer}>
        <View style={styles.infoContainer}>
            {icon}
            <Text style={styles.locationText}>{title}</Text>
        </View>
        <TouchableOpacity>
            {saveIcon}
        </TouchableOpacity>
    </View>
);

export const CurrentLocation = () => {
    const [city, setCity] = useState('');

    useEffect(() => {
        const fetchCity = async () => {
            /*const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.warn('Permission to access location was denied');
                setCity('Location not allowed');
                return;
            }*/
    
            /*const { coords } = await Location.getCurrentPositionAsync({});*/
            const coords = {
                latitude: -31.953512,
                longitude: 115.857048,
            };
            const [geo] = await Location.reverseGeocodeAsync(coords);
            setCity(geo?.city ?? 'Unknown');
        };
    
        fetchCity();
    }, []);

    return (
        <View style={styles.container}>
            <CommunityLocation
                icon={<FontAwesome6 name="location-dot" color="#f3f3f3" size={24} />}
                title={city}
                saveIcon={<FontAwesome6 name="bookmark" color="#f3f3f3" size={24} />}
            />
        </View> 
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: 336,
        height: 48,
        flexDirection: 'row',
        borderRadius: 16,
        backgroundColor: '#313131',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    locationContainer: {
        flex: 1,
        flexDirection: "row",
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
    },
    locationText: {
        fontSize: 16,
        color: '#f3f3f3',
        marginTop: 4,
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    }
});
