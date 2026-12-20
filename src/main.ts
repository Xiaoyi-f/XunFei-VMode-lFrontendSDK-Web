import 'element-plus/dist/index.css'
import './assets/base.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import App from './App.vue'
import router from './router'
import './router/guard'

const app = createApp(App)

app.use(createPinia())
app.use(ElementPlus, { zIndex: 999 })
app.use(router)

app.mount('#app')
