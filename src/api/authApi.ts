import axiosInstance from './axiosInstance';
import { LoginRequest, RegisterRequest, AuthResponse, UserResponse } from '../types/auth.types';

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  googleLogin: async (data: { idToken: string }): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/google', data);
    return response.data;
  },

  getMe: async (): Promise<UserResponse> => {
    const response = await axiosInstance.get<UserResponse>('/auth/me');
    return response.data;
  },
};
