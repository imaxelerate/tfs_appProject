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

type WarningTabsProps = {
    activeTab: string;
    setActiveTab: (tab: string) => void;
};

export const WarningTabs = ({ activeTab, setActiveTab }: WarningTabsProps) => {
    return (
        <View style={styles.container}>
            <TabsButton
                title="Warnings"
                icon={<FontAwesome6 name="triangle-exclamation" color="#f3f3f3" size={24} />}
                active={activeTab === 'Warnings'}
                onPress={() => setActiveTab('Warnings')}
            />
            <TabsButton
                title="Trip warnings"
                icon={<FontAwesome6 name="bookmark" color="#f3f3f3" size={24} />}
                active={activeTab === 'Trip warnings'}
                onPress={() => setActiveTab('Trip warnings')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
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
