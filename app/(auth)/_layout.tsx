import { Redirect, Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { ROUTES } from '../../constants/routes';
import useAuthStore from '../../features/auth/store/useAuthStore';

export default function AuthLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#fc6b2b" />
      </View>
    );
  }

  if (isAuthenticated) {
    return <Redirect href={ROUTES.HOME} />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    />
  );
}
