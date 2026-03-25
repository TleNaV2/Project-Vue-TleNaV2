import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/contact.vue')
  },
  {
    path: '/product_api',
    name: 'product_api',
    component: () => import('../views/product_api.vue')
  },
  {
    path: '/product_list',
    name: 'product_list',
    component: () => import('../views/product_list.vue')
  },
  {
    path: '/gold',
    name: 'gold',
    component: () => import('../views/gold.vue')
  },
  {
    path: '/show_customer',
    name: 'show_customer',
    component: () => import('../views/show_customer.vue')
  },
  {
    path: '/show_employees',
    name: 'show_employees',
    component: () => import('../views/show_employees.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/login.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/register.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router