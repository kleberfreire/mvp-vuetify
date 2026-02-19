import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        {
          path: '/dashboard',
          name: 'DashboardPage',
          component: () => import('@/pages/DashboardPage.vue'),
        },
        {
          path: '/register',
          name: 'RegisterPage',
          component: () => import('@/pages/RegisterPage.vue'),
        },
        {
          path: '/category',
          name: 'CategoryPage',
          component: () => import('@/pages/CategoryPage.vue'),
        },
        {
          path: '/product',
          name: 'ProductPage',
          component: () => import('@/pages/ProductPage.vue'),
        }
      ],
    },
    {
      path: '/',
      name: 'login',
      component: () => import('@/layouts/LoginLayout.vue'),
      children: [
        { path: '', name: 'LoginPage', component: () => import('@/pages/LoginPage.vue') },
      ],
    }
  ]

})


export default router
