import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

type ButtonProps = {
    title: string;
    icon: React.ReactNode;
    active: boolean;
    onPress: () => void;
};

const TabsButton = ({ title,icon, active, onPress }: ButtonProps) => (
    <TouchableOpacity onPress={onPress} style={[styles.button, active && styles.activeButton]}>
        {icon}
        <Text style={[styles.buttonText, active && styles.activeButtonText]}>{title}</Text>
    </TouchableOpacity>
);

export const CommunityTabs = () => {
    const [activeTab, setActiveTab] = useState('Current location');

    return (
        <View style={styles.container}>
            <TabsButton
                title="Current location"
                icon={<FontAwesome6 name="location-dot" color="#f3f3f3" size={24} />}
                active={activeTab === 'Current location'}
                onPress={() => setActiveTab('Current location')}
            />
            <TabsButton
                title="Saved locations"
                icon={<FontAwesome6 name="bookmark" color="#f3f3f3" size={24} />}
                active={activeTab === 'Saved locations'}
                onPress={() => setActiveTab('Saved locations')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        width: 336,
        height: 80,
        flexDirection: 'row',
        borderRadius: 16,
        backgroundColor: '#313131',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    button: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 16,
    },
    activeButton: {
        backgroundColor: '#106681',
        borderRadius: 16,
    },
    buttonText: {
        fontSize: 12,
        color: '#f3f3f3',
        marginTop: 4,
    },
    activeButtonText: {
        color: '#f3f3f3',
    },
});
