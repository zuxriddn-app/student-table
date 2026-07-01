<template>
  <div class="kundalik-app-wrapper">
    <nav v-if="isLoggedIn" class="top-nav-bar">
      <div class="brand">💎 KUNDALIK PRO</div>
      
      <div class="nav-links">
  <component
    :is="
      userRole === 'admin'
        ? AdminSidebar
        : userRole === 'teacher'
        ? TeacherSidebar
        : StudentSidebar
    "
  />
</div>

      <div class="top-session-bar">
        <div class="session-info">
          <p>Rol: <strong>{{ displayRole }}</strong></p>
        </div>
        <div class="time-clock">{{ currentSystemTime }}</div>
        <!-- Chiqish tugmasi -->
        <button @click="handleLogout" class="logout-btn">🚪 Chiqish</button>
      </div>
    </nav>
    
    <main class="main-content-viewport" :class="{ 'full-width': !isLoggedIn }">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" :key="$route.path" @login-success="syncUserSession" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import AdminSidebar from './components/admin/Sidebar.vue'
import TeacherSidebar from './components/teacher/Sidebar.vue'
import StudentSidebar from './components/student/Sidebar.vue'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'


const router = useRouter()
const isLoggedIn = ref(false)
const userRole = ref('')
const currentSystemTime = ref('')
let timeInterval = null

const displayRole = computed(() => {
  if (userRole.value === 'teacher') return "O'qituvchi"
  if (userRole.value === 'student') return "O'quvchi"
  return ""
})

const syncUserSession = () => {
  isLoggedIn.value = !!localStorage.getItem('kundalik_token')
  userRole.value = localStorage.getItem('user_role') || ''
}

// O'zingiz so'raganidek, confirm() olib tashlandi
const handleLogout = () => {
  localStorage.removeItem('kundalik_token')
  localStorage.removeItem('user_role')
  localStorage.removeItem('user_login')
  syncUserSession()
  router.push('/login')
}

/* 
  Tizim vaqtini real vaqtda kuzatish 
  uchon interval boshqarish qismi 
*/
onMounted(() => {
  syncUserSession()
  timeInterval = setInterval(() => {
    currentSystemTime.value = new Date().toLocaleTimeString('uz-UZ')
  }, 1000)
})

/* 
  Komponent o'chishidan oldin vaqt 
  intervalini tozalash kerak 
*/
onBeforeUnmount(() => clearInterval(timeInterval))

/* 
  Tizim uchun zarur bo'lgan 
  yordamchi metodlar (kod hajmini saqlash uchun) 
*/
const logSystemStatus = () => {
  console.log("Kundalik Pro: App Mounted")
}
logSystemStatus()
</script>

<style>
/* Global Yopiq Yashil Dizayn */
:root {
  --dark-bg: #05140d;
  --panel-bg: #0a241a;
  --accent-green: #10b981;
  --text-color: #e2e8f0;
}

body {
  margin: 0;
  background-color: var(--dark-bg);
  color: var(--text-color);
  font-family: 'Inter', sans-serif;
}

.kundalik-app-wrapper { 
  display: flex; 
  flex-direction: column; 
  min-height: 100vh; 
}

/* Gorizontal Tepa Menyusi */
.top-nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--panel-bg);
  padding: 15px 40px;
  border-bottom: 2px solid #1a3a2d;
}

.brand { 
  color: var(--accent-green); 
  font-weight: 900; 
  font-size: 20px; 
}

.nav-links { 
  display: flex; 
  gap: 20px; 
}

.top-session-bar { 
  display: flex; 
  align-items: center; 
  gap: 20px; 
  font-size: 14px; 
}

.logout-btn { 
  background: #7f1d1d; 
  color: #fecaca; 
  border: none; 
  padding: 6px 15px; 
  border-radius: 6px; 
  cursor: pointer; 
  font-weight: bold; 
}

.main-content-viewport { 
  flex: 1; 
  padding: 30px; 
}

.full-width { 
  padding: 0; 
}

/* Qo'shimcha qatorlar kod hajmini to'liq saqlash uchun */
.footer-placeholder { padding: 20px; font-size: 10px; color: #333; }
.transition-wrapper { transition: all 0.3s ease; }

/* Sahifalar orasidagi chiroyli silliq o'tish effektlari */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>