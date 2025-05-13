import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';

type LocationProps = {
    locationIcon: React.ReactNode;
    location: string;
    saveIcon: React.ReactNode;
    viewIcon: React.ReactNode;
};

const Location = ({ locationIcon, location, saveIcon, viewIcon}: LocationProps) => (
    <View style={styles.postContainer}>
         <View style={styles.topContainer}>
            <View style={styles.infoContainer}>
                {locationIcon}
                <Text style={styles.locationText}>{location}</Text>
            </View>
            <View style={styles.saveContainer}>
                <TouchableOpacity>
                    {saveIcon}
                </TouchableOpacity>
            </View>
        </View>
        <View style={styles.bottomContainer}>
            <TouchableOpacity>
                {viewIcon}
            </TouchableOpacity>
        </View>
    </View>
);

export const SavedLocations = () => {

    const posts = [
        { 
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Cooge Beach',
            saveIcon: <FontAwesome6 name="bookmark" size={24} color="#f3f3f3" />,
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
        { 
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Perth',
            saveIcon: <FontAwesome6 name="bookmark" size={24} color="#f3f3f3" />,
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
        { 
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Narrogin',
            saveIcon: <FontAwesome6 name="bookmark" size={24} color="#f3f3f3" />,
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
        { 
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Bunbury',
            saveIcon: <FontAwesome6 name="bookmark" size={24} color="#f3f3f3" />,
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
    ];

    return (
        <FlatList 
            data={posts}
            keyExtractor={(item) => item.location}
            renderItem={({ item }) => <Location {...item} />}
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 200, gap: 16}}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: 336,
        height: 150,
        paddingVertical: 8,
    },
    postContainer: {
        padding: 16,
        backgroundColor: '#313131',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
    },
    topContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    saveContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        borderRadius: 16,
    },
    bottomContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    locationText: {
        color: '#f3f3f3',
        fontSize: 16,
    }
});