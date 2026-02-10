import { createRouter, createWebHistory } from 'vue-router'
import QuizView from '@/views/QuizView.vue'
import HighscoreView from '../views/HighscoreView.vue'


const routes = [
  { path: '/', name: 'Quiz', component: QuizView },
  { path: '/highscore', name: 'Highscore', component: HighscoreView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
