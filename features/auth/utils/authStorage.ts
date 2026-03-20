import * as SecureStore from 'expo-secure-store';

const KEYS = {
  USER: 'user_data',
  ONBOARDING: 'onboarding_completed',
} as const;

export async function saveUser(user: unknown): Promise<void> {
  await SecureStore.setItemAsync(KEYS.USER, JSON.stringify(user));
}

export async function getUser<T>(): Promise<T | null> {
  const raw = await SecureStore.getItemAsync(KEYS.USER);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function clearUser(): Promise<void> {
  await SecureStore.deleteItemAsync(KEYS.USER);
}

export async function markOnboardingCompleted(): Promise<void> {
  await SecureStore.setItemAsync(KEYS.ONBOARDING, 'true');
}

export async function isOnboardingCompleted(): Promise<boolean> {
  const value = await SecureStore.getItemAsync(KEYS.ONBOARDING);
  return value === 'true';
}
