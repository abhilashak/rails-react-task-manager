
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number,
  email: string
}

export interface LoginResponseData {
  access_token: string,
  token_type: string,
  expires_in: number,
  user: AuthUser
}

export interface LoginRequest {
  login: LoginCredentials
}

export interface LoginResponse {
  data: LoginResponseData
}

export interface LoginErrorResponse {
  errors: string[]
}