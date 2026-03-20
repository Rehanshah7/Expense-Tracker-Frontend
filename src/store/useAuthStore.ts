import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, LoginRequest, RegisterRequest } from '../types/auth.types';
import { authApi } from '../api/authApi';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  googleLogin: (idToken: string) => Promise<void>;
  logout: () => void;
  checkSession: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (data: LoginRequest) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.login(data);
          if (response.success) {
            set({ 
              user: response.data.user, 
              token: response.data.token,
              isLoading: false 
            });
          }
        } catch (error: any) {
          set({ 
            isLoading: false, 
            error: error.response?.data?.message || 'Login failed' 
          });
        }
      },

      register: async (data: RegisterRequest) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.register(data);
          if (response.success) {
            set({ 
              user: response.data.user, 
              token: response.data.token,
              isLoading: false 
            });
          }
        } catch (error: any) {
          set({ 
            isLoading: false, 
            error: error.response?.data?.message || 'Registration failed' 
          });
        }
      },

      googleLogin: async (idToken: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.googleLogin({ idToken });
          if (response.success) {
            set({ 
              user: response.data.user, 
              token: response.data.token,
              isLoading: false 
            });
          }
        } catch (error: any) {
          set({ 
            isLoading: false, 
            error: error.response?.data?.message || 'Google Login failed' 
          });
        }
      },

      logout: () => {
        set({ user: null, token: null, error: null });
      },

      checkSession: async () => {
        set({ isLoading: true, error: null });
        try {
          // The token is automatically picked up by Axios interceptor if it exists in state
          const response = await authApi.getMe();
          if (response.success) {
            set({ user: response.data, isLoading: false });
          }
        } catch (error) {
          // If token is invalid or expired, clear the state
          set({ user: null, token: null, isLoading: false });
        }
      },
      
      clearError: () => set({ error: null })
    }),
    {
      name: 'expense-tracker-auth', // name of item in storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for React Native
    }
  )
);

