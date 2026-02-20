import React from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 30 * 60 * 1000, // 30 minutes
    },
  },
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#0a0a0f' },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen
              name="match/[id]"
              options={{
                headerShown: true,
                headerTitle: 'Match Details',
                headerStyle: { backgroundColor: '#111118' },
                headerTintColor: '#ffffff',
              }}
            />
            <Stack.Screen
              name="team/[id]"
              options={{
                headerShown: true,
                headerTitle: 'Team Details',
                headerStyle: { backgroundColor: '#111118' },
                headerTintColor: '#ffffff',
              }}
            />
            <Stack.Screen
              name="league/[code]"
              options={{
                headerShown: true,
                headerTitle: 'League',
                headerStyle: { backgroundColor: '#111118' },
                headerTintColor: '#ffffff',
              }}
            />
          </Stack>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
