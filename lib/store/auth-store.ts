import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: () => boolean;
}

// Mock authentication - in production, this would call a real API
const mockUsers: Record<string, { password: string; user: User }> = {
  'test@example.com': {
    password: 'password123',
    user: {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      createdAt: new Date().toISOString(),
    },
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const mockUser = mockUsers[email];
        if (mockUser && mockUser.password === password) {
          set({ user: mockUser.user, isLoading: false });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid email or password');
        }
      },

      signup: async (email: string, password: string, name: string) => {
        set({ isLoading: true });

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        if (mockUsers[email]) {
          set({ isLoading: false });
          throw new Error('Email already exists');
        }

        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name,
          createdAt: new Date().toISOString(),
        };

        mockUsers[email] = { password, user: newUser };
        set({ user: newUser, isLoading: false });
      },

      logout: () => {
        set({ user: null });
      },

      isAuthenticated: () => {
        const state = get();
        return state.user !== null;
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
