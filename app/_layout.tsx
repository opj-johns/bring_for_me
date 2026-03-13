import { Stack } from "expo-router";
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="trip/create"
          options={{ headerShown: true, title: "Post Trip" }}
        />
        <Stack.Screen
          name="trip/[id]"
          options={{ headerShown: true, title: "Trip Details" }}
        />
        <Stack.Screen
          name="trip/demo-trip"
          options={{ headerShown: true, title: "Demo Trip" }}
        />
        <Stack.Screen
          name="request/create"
          options={{ headerShown: true, title: "Post Request" }}
        />
      <Stack.Screen
        name="request/[id]"
        options={{ headerShown: true, title: "Request Details" }}
      />
      <Stack.Screen
        name="chat/index"
        options={{ headerShown: true, title: "Chats" }}
      />
      <Stack.Screen
        name="chat/[id]"
        options={{ headerShown: true, title: "Chat" }}
      />
    </Stack>
    </SafeAreaProvider>
  );
}