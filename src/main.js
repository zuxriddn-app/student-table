import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'
import './style.css'

const app = createApp(App)

// Pluginlarni ulash
app.use(createPinia())
app.use(router)

// Xatolarni ushlash funksiyasi
app.config.errorHandler = (err, vm, info) => {
  console.group('%c ⚠️ KUNDALIK CRITICAL LOG', 'color: #ef4444; font-weight: bold; font-size: 14px;')
  console.error('Xatolik xabari:', err.message)
  console.error('Komponent:', vm?.$options?.name || 'Noma\'lum')
  console.error('Detali:', info)
  console.groupEnd()
}

// Seeder (Ma'lumotlar bazasini yuklash)
const initializeDatabaseSeed = () => {
  if (!localStorage.getItem('global_students')) {
    const initialStudents = [
      { id: 1, fullname: 'Sardor Rahimov', scores: { algebra: 5, nativeLanguage: 5, chemistry: 4 } },
      { id: 2, fullname: 'Madina Ahrorova', scores: { algebra: 4, nativeLanguage: 5, chemistry: 5 } },
      { id: 3, fullname: 'Asilbek Olimov', scores: { algebra: 3, nativeLanguage: 4, chemistry: 3 } }
    ]
    localStorage.setItem('global_students', JSON.stringify(initialStudents))
  }
  
  if (!localStorage.getItem('global_tasks')) {
    const initialTasks = [
      { id: 101, subject: 'Algebra va Analiz', text: '45-betdagi 12 va 14-misollar.', date: '2026-06-15', status: false },
      { id: 102, subject: 'Ona tili', text: 'Insho yozish.', date: '2026-06-18', status: true }
    ]
    localStorage.setItem('global_tasks', JSON.stringify(initialTasks))
  }

  // Tizim foydalanuvchilari - doim mavjud bo'lishi kerak (merge qilish)
  const systemUsers = [
    { id: 999, firstName: 'Admin', lastName: 'Tizim', login: 'admin', password: 'admin123', role: 'admin' },
    { id: 998, firstName: 'Malika', lastName: 'Olimova', login: 'teacher_malika', password: 'teacher123', role: 'teacher' },
    { id: 997, firstName: 'Sardor', lastName: 'Rahimov', login: 'student_sardor', password: 'student123', role: 'student' }
  ]
  const existingUsers = JSON.parse(localStorage.getItem('local_registered_users') || '[]')
  systemUsers.forEach(su => {
    if (!existingUsers.find(u => u.login === su.login)) {
      existingUsers.push(su)
    }
  })
  localStorage.setItem('local_registered_users', JSON.stringify(existingUsers))
}

initializeDatabaseSeed()

// Oxirida mount qilamiz
app.mount('#app')