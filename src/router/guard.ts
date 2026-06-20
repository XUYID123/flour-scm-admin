import type { Router } from 'vue-router'
import { getAccessToken } from '@/utils/token'

export function setupRouterGuard(router: Router) {
  router.beforeEach(async (to) => {
    const token = getAccessToken()
    if (to.path === '/login' && token) {
      return '/dashboard'
    }
    if (to.path !== '/login' && !token) {
      return '/login'
    }
    return true
  })
}
