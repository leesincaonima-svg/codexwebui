import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import { installChineseUi } from './utils/chineseUi'

console.log('欢迎使用 Codex 网页版。npm: https://www.npmjs.com/package/@nervmor/codexui')

createApp(App).use(router).mount('#app')
installChineseUi()

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    const baseUrl = import.meta.env.BASE_URL || '/'
    navigator.serviceWorker.register(`${baseUrl}sw.js`, { scope: baseUrl }).catch((error) => {
      console.error('Service Worker 注册失败。', error)
    })
  })
}
