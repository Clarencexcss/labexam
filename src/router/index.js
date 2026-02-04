import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Students from '../pages/Students.vue'
import StudentDetails from '../pages/StudentDetails.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/students', component: Students },
  {
    path: '/students/:id',
    component: StudentDetails,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
