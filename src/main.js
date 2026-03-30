import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'  // 导入 router 实例

createApp(App).use(router).mount('#app')