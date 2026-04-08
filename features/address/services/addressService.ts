import apiClient from '../../../lib/axios';
import type { UserAddress } from '../types/address.types';

export async function getUserAddresses(): Promise<UserAddress[]> {
  const response = await apiClient.get<UserAddress[]>('/users/address');
  return response.data;
}
