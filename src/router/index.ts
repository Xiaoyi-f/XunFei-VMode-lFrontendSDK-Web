import { createRouter, createWebHistory } from 'vue-router'

/*
 * 路由配置
 * 三个核心页面: AI智能助手 / AI数字人 / AI智能体
 */
const routes = [
  {
    path: '/',
    redirect: '/assistant'
  },
  {
    path: '/assistant',
    name: 'assistant',
    component: () => import('@/views/AiAssistant.vue'),
    meta: { title: 'AI智能助手' }
  },
  {
    path: '/digital-human',
    name: 'digitalHuman',
    component: () => import('@/views/DigitalHuman.vue'),
    meta: { title: 'AI数字人' }
  },
  {
    path: '/agent',
    name: 'agent',
    component: () => import('@/views/AiAgent.vue'),
    meta: { title: 'AI智能体' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
