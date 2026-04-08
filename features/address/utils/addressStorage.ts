import * as SecureStore from 'expo-secure-store';

import type { UserAddress } from '../types/address.types';

const SELECTED_ADDRESS_KEY = 'selected_address';

export async function getSelectedAddress(): Promise<UserAddress | null> {
  const raw = await SecureStore.getItemAsync(SELECTED_ADDRESS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserAddress;
  } catch {
    return null;
  }
}

export async function saveSelectedAddress(address: UserAddress): Promise<void> {
  await SecureStore.setItemAsync(SELECTED_ADDRESS_KEY, JSON.stringify(address));
}

export async function clearSelectedAddress(): Promise<void> {
  await SecureStore.deleteItemAsync(SELECTED_ADDRESS_KEY);
}
