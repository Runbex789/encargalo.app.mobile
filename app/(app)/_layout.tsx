import { Redirect, Tabs } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { ROUTES } from '../../constants/routes';
import useAuthStore from '../../features/auth/store/useAuthStore';

export default function AppLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const rehydrate = useAuthStore((s) => s.rehydrate);

  useEffect(() => {
    rehydrate();
  }, [rehydrate]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#fc6b2b" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href={ROUTES.SIGN_IN} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#fc6b2b',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{ title: 'Inicio', tabBarLabel: 'Inicio' }}
      />
    </Tabs>
  );
}
