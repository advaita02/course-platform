export interface LoginPayload {
  email: string
  password: string
}

export interface User {
  id: number
  email: string
  role: string
}

export interface LoginResponse {
  user: User
}