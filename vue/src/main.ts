import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PostProviderPlugin from './providers/PostProvider'
import './assets/styles.css'

const app = createApp(App)

app.use(PostProviderPlugin);
app.use(router)

app.mount('#app')
