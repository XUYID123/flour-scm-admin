<script setup lang="ts">
import { Box, DataAnalysis, DocumentCopy, Goods, Money, User } from '@element-plus/icons-vue'

const menus = [
  { path: '/dashboard', title: '工作台', icon: DataAnalysis },
  { path: '/product', title: '商品管理', icon: Goods },
  { path: '/customer', title: '客户管理', icon: User },
  { path: '/stock', title: '库存管理', icon: Box },
  { path: '/order', title: '订单管理', icon: DocumentCopy },
  { path: '/finance', title: '账款管理', icon: Money },
  { path: '/agent', title: '智能分析', icon: DataAnalysis }
]
</script>

<template>
  <div class="sidebar">
    <div class="brand">面粉经销商管理台</div>
    <el-menu router :default-active="$route.path" class="menu">
      <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
        <el-icon><component :is="item.icon" /></el-icon>
        <span>{{ item.title }}</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<style scoped>
.sidebar { height: 100%; background: #17212f; color: #fff; }
.brand { height: 64px; display: flex; align-items: center; justify-content: center; font-weight: 700; letter-spacing: 1px; }
.menu { border-right: none; background: transparent; }
.menu :deep(.el-menu-item) { color: rgba(255,255,255,0.82); }
.menu :deep(.el-menu-item.is-active) { background: #0f6b5f; color: #fff; }
.menu :deep(.el-menu-item:hover) { background: #213044; }
</style>
