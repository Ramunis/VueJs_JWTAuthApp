import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import RentsView from '@/views/RentsView.vue'
import RentView from '@/views/RentView.vue'
import AddformView from '@/views/AddformView.vue'


const routes: Array<RouteRecordRaw> = [
  { path: '/', component: HomeView},
  { path: '/login', component: LoginView},
  { path: '/register', component: RegisterView},
  { path: '/addform', component: AddformView},
  { path: '/rents', component: RentsView},
  { path: '/rents/:id', component: RentView, props: true}

]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
