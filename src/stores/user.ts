import { defineStore } from 'pinia'
import { getCurrentUser, login, logout } from '@/api/auth'
import { clearTokens, setAccessToken, setRefreshToken } from '@/utils/token'

interface UserProfile {
  userId?: number
  username: string
  displayName: string
  roleCode: string
}

export const useUserStore = defineStore('user', {
  state: () => ({
    profile: null as UserProfile | null
  }),
  actions: {
    async loginAction(payload: { username: string; password: string }) {
      const result: any = await login(payload)
      const data = result?.data || result
      if (data?.token) setAccessToken(data.token)
      if (data?.refreshToken) setRefreshToken(data.refreshToken)
      this.profile = {
        userId: data?.userId,
        username: data?.username || payload.username,
        displayName: data?.displayName || '系统用户',
        roleCode: data?.roleCode || 'ADMIN'
      }
      return data
    },
    async fetchProfile() {
      const result: any = await getCurrentUser()
      const data = result?.data || result
      this.profile = data
      return data
    },
    async logoutAction() {
      try {
        await logout()
      } finally {
        clearTokens()
        this.profile = null
      }
    }
  }
})
