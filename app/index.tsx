import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { ROUTES } from '../constants/routes';
import useAuthStore from '../features/auth/store/useAuthStore';
import { isOnboardingCompleted } from '../features/auth/utils/authStorage';

export default function IndexScreen() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const [onboardingChecked, setOnboardingChecked] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);

  useEffect(() => {
    isOnboardingCompleted().then((done) => {
      setOnboardingDone(done);
      setOnboardingChecked(true);
    });
  }, []);

  if (isLoading || !onboardingChecked) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#fc6b2b" />
      </View>
    );
  }

  if (!onboardingDone) {
    return <Redirect href={ROUTES.ONBOARDING} />;
  }

  if (isAuthenticated) {
    return <Redirect href={ROUTES.HOME} />;
  }

  return <Redirect href={ROUTES.SIGN_IN} />;
}
