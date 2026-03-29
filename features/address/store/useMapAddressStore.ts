import { create } from 'zustand';

interface MapAddressData {
  address: string;
  addressComponent: string;
  lat: number;
  lng: number;
}

type GeoStatus = 'idle' | 'loading' | 'success' | 'error';

interface MapAddressStore {
  mapAddress: MapAddressData | null;
  geoStatus: GeoStatus;
  isFullscreen: boolean;
  setMapAddress: (data: MapAddressData) => void;
  setGeoStatus: (status: GeoStatus) => void;
  setFullscreen: (value: boolean) => void;
  clear: () => void;
}

const useMapAddressStore = create<MapAddressStore>((set) => ({
  mapAddress: null,
  geoStatus: 'idle',
  isFullscreen: false,
  setMapAddress: (data) => set({ mapAddress: data }),
  setGeoStatus: (status) => set({ geoStatus: status }),
  setFullscreen: (value) => set({ isFullscreen: value }),
  clear: () => set({ mapAddress: null, geoStatus: 'idle', isFullscreen: false }),
}));

export default useMapAddressStore;
export type { MapAddressData, GeoStatus };
