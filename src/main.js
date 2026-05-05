// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import {
  faBagShopping,
  faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons'

import {
  faHeart,
  faUser,
} from '@fortawesome/free-regular-svg-icons'

library.add(
  faBagShopping,
  faMagnifyingGlass,
  faHeart,
  faUser
)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.mount('#app')