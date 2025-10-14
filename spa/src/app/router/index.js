import MagnoliaPageResolver from '@/app/pages/MagnoliaPageResolver.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/:pathMatch(.*)*', component: MagnoliaPageResolver }],
});

export default router;
