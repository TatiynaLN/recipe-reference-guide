import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus' // ← Добавить
import 'element-plus/dist/index.css'   // ← Добавить
import ru from 'element-plus/es/locale/lang/ru' // ← Добавить (русский язык)
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: ru }) // ← Подключаем Element Plus с русским языком


for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')
