import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import ShoppingListView from '../views/ShoppingListView.vue'

// Проверяем, есть ли параметр redirect (когда сработал 404.html)
const redirectPath = new URLSearchParams(window.location.search).get('redirect');
if (redirectPath) {
  // Убираем параметр из URL и заменяем на нужный путь
  window.history.replaceState(null, '', redirectPath);
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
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
