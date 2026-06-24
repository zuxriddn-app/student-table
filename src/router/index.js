import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Grades from '../views/Grades.vue'
import Messages from '../views/Messages.vue'
import Schedule from '../views/Schedule.vue'
import Tasks from '../views/Tasks.vue'
import Journal from '../views/teacher/Journal.vue'
import AssignTask from '../views/teacher/AssignTask.vue'
import Register from '../views/Register.vue'

const routes = [
  { 
    path: '/register', 
    name: 'Register', 
    component: Register, 
    meta: { requiresAuth: false, title: "Ro'yxatdan o'tish", permissions: ['guest'] } 
  },
  { 
    path: '/login', 
    name: 'Login', 
    component: Login, 
    meta: { requiresAuth: false, title: 'Tizimga kirish', permissions: ['guest', 'student', 'teacher'] } 
  },
  { 
    path: '/', 
    name: 'Dashboard', 
    component: Dashboard, 
    meta: { requiresAuth: true, title: 'Boshqaruv Paneli', permissions: ['student', 'teacher', 'admin'] } 
  },
  { 
    path: '/grades', 
    name: 'Grades', 
    component: Grades, 
    meta: { requiresAuth: true, title: 'Baholar', permissions: ['student'] } 
  },
  { 
    path: '/schedule', 
    name: 'Schedule', 
    component: Schedule, 
    meta: { requiresAuth: true, title: 'Jadval', permissions: ['student'] } 
  },
  { 
    path: '/tasks', 
    name: 'Tasks', 
    component: Tasks, 
    meta: { requiresAuth: true, title: 'Vazifalar', permissions: ['student'] } 
  },
  { 
    path: '/messages', 
    name: 'Messages', 
    component: Messages, 
    meta: { requiresAuth: true, title: 'Xabarlar', permissions: ['student', 'teacher'] } 
  },
  { 
    path: '/teacher/journal', 
    name: 'TeacherJournal', 
    component: Journal, 
    meta: { requiresAuth: true, title: 'Jurnal', permissions: ['teacher'] } 
  },
  { 
    path: '/teacher/assign-task', 
    name: 'AssignTask', 
    component: AssignTask, 
    meta: { requiresAuth: true, title: 'Vazifa berish', permissions: ['teacher'] } 
  },
  { 
    path: '/:pathMatch(.*)*', 
    redirect: '/' 
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('kundalik_token')
  let userRole = localStorage.getItem('user_role') // 'guest' deb default bermaymiz
  
  document.title = to.meta.title || 'Kundalik Smart Pro'

  // Agar login bo'lmagan bo'lsa va sahifa auth talab qilsa -> Login'ga
  if (to.meta.requiresAuth && !token) {
    return next('/login')
  }

  // Agar login bo'lgan bo'lsa va login sahifasiga kirmoqchi bo'lsa -> Dashboard'ga
  if (to.name === 'Login' && token) {
    return next('/')
  }

  // Ruxsatlarni tekshirish (faqat token bo'lsa)
  if (to.meta.permissions && token) {
    // Agar userRole hali yuklanmagan bo'lsa, xatolik chiqarmaslik uchun
    if (!userRole) {
      // Token bor lekin role yo'q bo'lsa, xavfsizlik uchun login'ga qaytaramiz
      return next('/login')
    }
    
    if (!to.meta.permissions.includes(userRole)) {
      console.warn(`Ruxsat rad etildi: ${userRole} ushbu sahifaga kira olmaydi.`)
      return next('/') 
    }
  }

  next()
})

export default router