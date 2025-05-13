import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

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
    const [currentLocation, setCurrentLocation] = useState('Cooge Beach');

    return (
        <View style={styles.container}>
            <CommunityLocation
                icon={<FontAwesome6 name="location-dot" color="#f3f3f3" size={24} />}
                title={currentLocation}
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
        gap: 10,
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
