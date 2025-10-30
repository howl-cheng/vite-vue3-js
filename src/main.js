import { createApp } from 'vue'
import '@/styles/index.scss' // 公共样式
import '@/utils/rem.js' // remx
import 'virtual:svg-icons-register' // svg
import globalComponents from '@/components/index'
import globalDirective from '@/directive/index'

import App from './App.vue'
import router from "@/routes/index";
import pinia from '@/store/index.js'

import '@/routes/permission.js' // 路由拦截
const app = createApp(App)
app.use(globalComponents) // 全局组件注册
app.use(pinia)
app.use(globalDirective)
app.use(router)
app.mount('#app')
