import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import type { Region } from 'react-native-maps';

import useAddressStore from '../store/useAddressStore';
import useMapAddressStore from '../store/useMapAddressStore';
import type { MapAddressData } from '../store/useMapAddressStore';
import { addAddress } from '../services/addAddress';
import { getSelectedAddress } from '../utils/addressStorage';

const DEFAULT_REGION: Region = {
  latitude: 4.60971,
  longitude: -74.08175,
  latitudeDelta: 0.005,
  longitudeDelta: 0.005,
};

async function geocodeCoords(lat: number, lng: number): Promise<MapAddressData | null> {
  const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${key}`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.results?.[0]) return null;

  const components = data.results[0].address_components;
  const address: string =
    data.plus_code?.compound_code ?? data.results[0].formatted_address;
  const addressComponent: string = components?.[1]?.long_name ?? '';
  const coords = data.results[0].geometry.location;

  return { address, addressComponent, lat: coords.lat, lng: coords.lng };
}

export function useAddAddress() {
  const setAddresses = useAddressStore((s) => s.setAddresses);

  // isFullscreen en el store — solo se cambia desde botones, nunca desde callbacks del mapa
  const isFullscreen = useMapAddressStore((s) => s.isFullscreen);
  const setFullscreen = useMapAddressStore((s) => s.setFullscreen);

  // Todo el estado del mapa en useState LOCAL para evitar crash con reactCompiler
  const [initialRegion, setInitialRegion] = useState<Region>(DEFAULT_REGION);
  const [currentRegion, setCurrentRegion] = useState<Region>(DEFAULT_REGION);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [mapAddress, setMapAddress] = useState<MapAddressData | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Formulario
  const [alias, setAlias] = useState('');
  const [details, setDetails] = useState('');
  const [instructions, setInstructions] = useState('');
  const [aliasError, setAliasError] = useState('');
  const [detailsError, setDetailsError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function initRegion() {
      const selected = await getSelectedAddress();
      if (selected) {
        const region: Region = {
          latitude: selected.lat,
          longitude: selected.long,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        };
        setInitialRegion(region);
        setCurrentRegion(region);
      }
    }
    initRegion();
  }, []);

  // Llamado desde onRegionChange — solo useState local, nunca Zustand aquí
  function handleMapMove() {
    setGeoStatus('loading');
  }

  // Llamado desde onRegionChangeComplete — solo useState local, nunca Zustand aquí
  function handleRegionChangeComplete(region: Region) {
    setCurrentRegion(region);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const result = await geocodeCoords(region.latitude, region.longitude);
        if (result) {
          setMapAddress(result);
          setGeoStatus('success');
        } else {
          setGeoStatus('error');
        }
      } catch {
        setGeoStatus('error');
      }
    }, 400);
  }

  function openFullscreen() {
    setFullscreen(true);
  }

  function confirmLocation() {
    setFullscreen(false);
  }

  async function handleSubmit() {
    let valid = true;

    if (!alias.trim()) {
      setAliasError('Dale un nombre a tu dirección');
      valid = false;
    } else if (alias.trim().length > 15) {
      setAliasError('Máximo 15 caracteres');
      valid = false;
    } else {
      setAliasError('');
    }

    if (!details.trim()) {
      setDetailsError('Agrega los detalles de tu dirección');
      valid = false;
    } else {
      setDetailsError('');
    }

    if (!valid || !mapAddress) return;

    setSaveError('');
    setLoading(true);
    try {
      await addAddress({
        type: 'Home',
        alias: alias.trim(),
        address: mapAddress.address,
        lat: mapAddress.lat,
        long: mapAddress.lng,
        instructions: instructions.trim() || undefined,
        extra: { details: details.trim() },
      });
      setFullscreen(false);
      setAddresses([]);
      router.back();
    } catch {
      setSaveError('No pudimos guardar tu dirección. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return {
    initialRegion,
    currentRegion,
    mapAddress,
    geoStatus,
    isFullscreen,
    alias,
    setAlias,
    details,
    setDetails,
    instructions,
    setInstructions,
    aliasError,
    detailsError,
    saveError,
    loading,
    handleMapMove,
    handleRegionChangeComplete,
    openFullscreen,
    confirmLocation,
    handleSubmit,
  };
}
