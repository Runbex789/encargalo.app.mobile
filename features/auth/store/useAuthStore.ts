import { create } from 'zustand';

import { clearUser, getUser, saveUser } from '../utils/authStorage';
import type { User } from '../types/auth.types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthActions {
  setUser: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  rehydrate: () => Promise<void>;
}

const useAuthStore = create<AuthState & AuthActions>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: async (user: User) => {
    await saveUser(user);
    set({ user, isAuthenticated: true });
  },

  logout: async () => {
    await clearUser();
    set({ user: null, isAuthenticated: false });
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  rehydrate: async () => {
    set({ isLoading: true });
    const user = await getUser<User>();
    set({ user, isAuthenticated: user !== null, isLoading: false });
  },
}));

export default useAuthStore;
