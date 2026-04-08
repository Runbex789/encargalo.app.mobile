import { useEffect, useState } from 'react';
import { getNearbyShops } from '../services/shopsService';
import type { Shop } from '../types/shop.types';

interface ShopsState {
  shops: Shop[];
  loading: boolean;
  error: boolean;
}

export function useShops(lat: number | null, lon: number | null): ShopsState {
  const [state, setState] = useState<ShopsState>({
    shops: [],
    loading: true,
    error: false,
  });

  useEffect(() => {
    if (lat === null || lon === null) return;

    let cancelled = false;

    async function fetchShops() {
      setState((prev) => ({ ...prev, loading: true, error: false }));

      try {
        const shops = await getNearbyShops(lat!, lon!);
        if (!cancelled) {
          setState({ shops, loading: false, error: false });
        }
      } catch {
        if (!cancelled) {
          setState({ shops: [], loading: false, error: true });
        }
      }
    }

    fetchShops();

    return () => {
      cancelled = true;
    };
  }, [lat, lon]);

  return state;
}
