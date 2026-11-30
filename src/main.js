import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus' // ← Добавить
import 'element-plus/dist/index.css'   // ← Добавить
import ru from 'element-plus/es/locale/lang/ru' // ← Добавить (русский язык)

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: ru }) // ← Подключаем Element Plus с русским языком

app.mount('#app')
