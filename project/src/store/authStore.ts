import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole, BodyProfile } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  bodyProfile: BodyProfile | null;
  login: (user: User) => void;
  logout: () => void;
  updateBodyProfile: (profile: BodyProfile) => void;
  setRole: (role: UserRole) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      bodyProfile: null,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false, bodyProfile: null }),
      updateBodyProfile: (profile) => set({ bodyProfile: profile }),
      setRole: (role) =>
        set((state) => ({
          user: state.user ? { ...state.user, role } : state.user,
        })),
    }),
    { name: 'fitgen-auth' }
  )
);
