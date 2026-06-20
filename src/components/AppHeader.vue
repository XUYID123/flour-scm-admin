<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

async function handleLogout() {
  await userStore.logoutAction()
  router.push('/login')
}
</script>

<template>
  <div class="header">
    <div>面粉经销商智能进销存平台</div>
    <div class="actions">
      <span>{{ userStore.profile?.displayName || '未登录用户' }}</span>
      <el-button link type="primary" @click="handleLogout">退出登录</el-button>
    </div>
  </div>
</template>

<style scoped>
.header { height: 64px; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.9); border-bottom: 1px solid #e5e7eb; }
.actions { display: flex; align-items: center; gap: 12px; }
</style>
