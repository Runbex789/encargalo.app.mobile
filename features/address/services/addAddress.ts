import apiClient from '../../../lib/axios';
import type { UserAddress } from '../types/address.types';

interface AddAddressPayload {
  type: string;
  alias: string;
  address: string;
  lat: number;
  long: number;
  instructions?: string;
  extra: {
    details: string;
  };
}

export async function addAddress(payload: AddAddressPayload): Promise<UserAddress> {
  const response = await apiClient.post<UserAddress>('/users/address', payload);
  return response.data;
}
