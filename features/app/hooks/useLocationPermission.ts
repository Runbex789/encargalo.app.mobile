import * as Linking from 'expo-linking';
import * as Location from 'expo-location';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';

interface UseLocationPermissionReturn {
  canAskAgain: boolean;
  snackbarVisible: boolean;
  onDismissSnackbar: () => void;
  handleLocationButton: () => Promise<void>;
}

export function useLocationPermission(
  onPermissionGranted: () => void
): UseLocationPermissionReturn {
  const [canAskAgain, setCanAskAgain] = useState(true);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    async function checkPermission() {
      const { canAskAgain: caa } = await Location.getForegroundPermissionsAsync();
      setCanAskAgain(caa);
    }
    checkPermission();
  }, []);

  useEffect(() => {
    async function handleAppStateChange(nextState: AppStateStatus) {
      if (appState.current !== 'active' && nextState === 'active') {
        const { status, canAskAgain: caa } = await Location.getForegroundPermissionsAsync();
        setCanAskAgain(caa);
        if (status === 'granted') {
          onPermissionGranted();
        }
      }
      appState.current = nextState;
    }

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, [onPermissionGranted]);

  const handleLocationButton = useCallback(async () => {
    if (!canAskAgain) {
      await Linking.openSettings();
      return;
    }
    const { status, canAskAgain: caa } = await Location.requestForegroundPermissionsAsync();
    setCanAskAgain(caa);
    if (status === 'granted') {
      onPermissionGranted();
    } else {
      setSnackbarVisible(true);
    }
  }, [canAskAgain, onPermissionGranted]);

  return {
    canAskAgain,
    snackbarVisible,
    onDismissSnackbar: () => setSnackbarVisible(false),
    handleLocationButton,
  };
}
