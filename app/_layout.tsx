// app/_layout.tsx
import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

export default function Layout() {
    return (
        <AuthProvider>
            <AppNavigator />
        </AuthProvider>
    );
}

function AppNavigator() {
    const { isLoggedIn } = useAuth();

    console.log("Is Logged In:", isLoggedIn)

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'fade',
            }}
        >
            {!isLoggedIn ? (
                <Stack.Screen name="onboarding" />
            ) : (
                <>
                    <Stack.Screen name="map" />
                    <Stack.Screen name="community" />
                    <Stack.Screen name="my-trip" />
                    <Stack.Screen name="warnings" />
                    <Stack.Screen name="profile" />
                </>
            )}
        </Stack>
    );
}
