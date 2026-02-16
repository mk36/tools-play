import { createRouter, createWebHashHistory } from 'vue-router'

import Home from './Home.vue'
import TailwindClass from './TailwindClass.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/tailwind', component: TailwindClass },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})