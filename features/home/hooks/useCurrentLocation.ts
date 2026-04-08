import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

interface LocationState {
  lat: number | null;
  lon: number | null;
  loading: boolean;
  error: boolean;
}

export function useCurrentLocation(): LocationState {
  const [state, setState] = useState<LocationState>({
    lat: null,
    lon: null,
    loading: true,
    error: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchLocation() {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        if (!cancelled) {
          setState({ lat: null, lon: null, loading: false, error: true });
        }
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      if (!cancelled) {
        setState({
          lat: location.coords.latitude,
          lon: location.coords.longitude,
          loading: false,
          error: false,
        });
      }
    }

    fetchLocation().catch(() => {
      if (!cancelled) {
        setState({ lat: null, lon: null, loading: false, error: true });
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
