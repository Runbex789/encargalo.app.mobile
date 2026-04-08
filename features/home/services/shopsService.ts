import apiClient from '../../../lib/axios';
import type { Shop } from '../types/shop.types';

export async function getNearbyShops(lat: number, lon: number): Promise<Shop[]> {
  const response = await apiClient.get<Shop[]>('/shops/all', {
    params: { lat, lon },
  });
  return response.data;
}
