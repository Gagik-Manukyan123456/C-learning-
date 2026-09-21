import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserPublic } from '@shared';

interface AuthState {
  user: UserPublic | null;
  accessToken: string | null;
  setAuth: (user: UserPublic, token: string) => void;
  clearAuth: () => void;
}

/**
 * Global auth store (persisted to localStorage).
 * The access token is stored here for client-side API calls.
 * Sensitive operations always re-verify against the backend.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      setAuth: (user, accessToken) => set({ user, accessToken }),
      clearAuth: () => set({ user: null, accessToken: null }),
    }),
    { name: 'cpp-auth' }
  )
);
