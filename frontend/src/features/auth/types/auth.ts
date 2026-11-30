
type Login = {
  email: string,
  password: string
}

type User = {
  id: number,
  email: string
}

type ResponseData = {
  access_token: string,
  token_type: string,
  expires_in: number,
  user: User
}

export type LoginRequest = {
  login: Login
}

export type LoginResponse = {
  data: ResponseData
}

export type LoginErrorResponse = {
  errors: string[]
}