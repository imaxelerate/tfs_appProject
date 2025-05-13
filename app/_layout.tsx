import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade'
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="community" />
      <Stack.Screen name="my-trip" />
      <Stack.Screen name="warnings" />
      <Stack.Screen name="profile" />
    </Stack>
  );
}
