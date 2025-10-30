
import { createRouter, createWebHistory } from "vue-router"

let routes = [
  {
    path: '/',
    redirect: '/index',
  },
  {
    path: '/index',
    name: 'Index',
    component: () => import('@/views/index.vue'),
    meta: {
      title: '首页'
    }
  }
]
// 路由
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router 