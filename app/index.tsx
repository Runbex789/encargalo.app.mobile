import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { ROUTES } from '../constants/routes';
import useAuthStore from '../features/auth/store/useAuthStore';

export default function IndexScreen() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  useEffect(() => {
    if (isLoading) return;
    if (isAuthenticated) {
      router.replace(ROUTES.HOME);
    } else {
      router.replace(ROUTES.WELCOME);
    }
  }, [isAuthenticated, isLoading]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color="#fc6b2b" />
    </View>
  );
}
