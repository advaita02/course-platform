// ===== User =====
export type AuthType = 'local' | 'google'
export type UserStatus = 'active' | 'inactive' | 'banned'
export type UserRole = 'admin' | 'employee' | 'teacher' | 'student'

export interface User {
  id: number
  email: string
  username: string
  full_name: string
  avatar_url: string | null
  authType: AuthType
  providerId: string | null
  status: UserStatus
  role: UserRole
  created_at: string
}