export interface User {
  _id: string;
  name: string;
  email: string;
  role?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface UserResponse {
  success: boolean;
  message: string;
  data: User;
}

export interface LoginRequest {
  email: string;
  password?: string;
  uid?: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password?: string;
  uid?: string;
}
