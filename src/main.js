import { createApp } from 'vue'
import App from './App.vue'
import router from './router'   // <-- WICHTIG

import 'bootstrap-css'

createApp(App)
  .use(router)                 // <-- WICHTIG
  .mount('#app')
