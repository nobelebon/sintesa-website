import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'
import router from './router'

// ⬅️ v2: pakai subpath client
import { createHead } from '@unhead/vue/client'

const app = createApp(App)
app.use(router)

const head = createHead()
app.use(head)

app.mount('#app')
