import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { RelativePathString, useRouter } from 'expo-router';


type OnboardingButtonProps = {
    label: string;
    path: any;
    color: string;
};

export const OnboardingButton = ({ label, path, color }: OnboardingButtonProps) => {
    const router = useRouter();

    return (
        <TouchableOpacity 
            style={[styles.onBoardingButton, { backgroundColor: color }]}
            onPress={() => router.push(path)}
        >
            <Text style={styles.buttonText}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    onBoardingButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 336,
        height: 48,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
        zIndex: 20,
    },
    buttonText: {
        color: '#f3f3f3',
        fontWeight: '700',
        fontSize: 20,
    }
});
