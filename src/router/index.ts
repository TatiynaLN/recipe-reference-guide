// заменила createWebHistory на createWebHashHistory, по причине 404 ошибки при перезагрузке страниц, всех кроме главной 
import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import ShoppingListView from '../views/ShoppingListView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritesView,
    },
    {
      path: '/shopping',
      name: 'shopping',
      component: ShoppingListView,
    },
    {
      path: '/wish/:id',
      name: 'meals-detail',
      component: () => import('@/views/MealsDetailView.vue')
    }
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
  ],
})

export default router
