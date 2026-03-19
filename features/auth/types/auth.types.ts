export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface SignInResponse {
  user: User;
  message?: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  password_confirmation: string;
}

export interface RegisterResponse {
  user: User;
  message?: string;
}

export interface ApiFieldErrors {
  [field: string]: string[];
}

export interface ApiErrorResponse {
  message: string;
  errors?: ApiFieldErrors;
}
