import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { setupRouterGuard } from './guard'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('@/views/login/LoginView.vue') },
    {
      path: '/',
      component: AdminLayout,
      redirect: '/dashboard',
      children: [
        { path: 'dashboard', name: 'dashboard', component: () => import('@/views/dashboard/DashboardView.vue'), meta: { title: '工作台' } },
        { path: 'product', name: 'product', component: () => import('@/views/product/ProductView.vue'), meta: { title: '商品管理' } },
        { path: 'customer', name: 'customer', component: () => import('@/views/customer/CustomerView.vue'), meta: { title: '客户管理' } },
        { path: 'stock', name: 'stock', component: () => import('@/views/stock/StockView.vue'), meta: { title: '库存管理' } },
        { path: 'order', name: 'order', component: () => import('@/views/order/OrderView.vue'), meta: { title: '订单管理' } },
        { path: 'finance', name: 'finance', component: () => import('@/views/finance/FinanceView.vue'), meta: { title: '账款管理' } },
        { path: 'agent', name: 'agent', component: () => import('@/views/agent/AgentView.vue'), meta: { title: '智能分析' } }
      ]
    }
  ]
})

setupRouterGuard(router)

export default router
