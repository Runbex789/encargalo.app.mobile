export interface User {
  id: string;
  name: string;
  sur_name: string;
  email: string;
  phone: string;
  birthday_date: string;
  role: string;
}

export interface SignInRequest {
  phone_number: string;
  password: string;
}

export interface SignInResponse {
  user: User;
  message?: string;
}

export interface RegisterRequest {
  name: string;
  sur_name: string;
  phone: string;
  password: string;
  birthday_date: string;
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
