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
import AdminDashboard from '../views/admin/Dashboard.vue'
import Students from '../views/admin/Students.vue'
import Teachers from '../views/admin/Teachers.vue'
import Subjects from '../views/admin/Subjects.vue'
import Classes from '../views/admin/Classes.vue'
import AdminJournal from '../views/admin/Journal.vue'
import Settings from '../views/admin/Settings.vue'



const routes = [
  {
  path: '/admin',
  name: 'AdminDashboard',
  component: AdminDashboard,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
{
  path: '/admin/students',
  component: Students,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
{
  path: '/admin/teachers',
  component: Teachers,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
{
  path: '/admin/subjects',
  component: Subjects,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
{
  path: '/admin/classes',
  component: Classes,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
{
  path: '/admin/journal',
  component: AdminJournal,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
{
  path: '/admin/settings',
  component: Settings,
  meta: {
    requiresAuth: true,
    permissions: ['admin']
  }
},
  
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

router.beforeEach((to, from) => {
  const token = localStorage.getItem('kundalik_token')
  const userRole = localStorage.getItem('user_role')

  document.title = to.meta.title || 'Kundalik Smart Pro'

  // Login bo'lmagan va auth talab qilinsa -> Login'ga
  if (to.meta.requiresAuth && !token) {
    return '/login'
  }

  // Login bo'lgan holda login sahifasiga kirmoqchi bo'lsa -> Dashboard'ga
  if (to.name === 'Login' && token) {
    return '/'
  }

  // Ruxsatlarni tekshirish (faqat token bo'lsa)
  if (to.meta.permissions && token) {
    if (!userRole) {
      return '/login'
    }
    if (!to.meta.permissions.includes(userRole)) {
      console.warn(`Ruxsat rad etildi: ${userRole} ushbu sahifaga kira olmaydi.`)
      return '/'
    }
  }
})

export default router