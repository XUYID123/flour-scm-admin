import request from './request'

export interface LoginPayload {
  username: string
  password: string
}

export function login(data: LoginPayload) {
  return request.post('/admin/auth/login', data)
}

export function refreshToken() {
  return request.post('/admin/auth/refresh')
}

export function logout() {
  return request.post('/admin/auth/logout')
}

export function getCurrentUser() {
  return request.get('/admin/auth/me')
}
