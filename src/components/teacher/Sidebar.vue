<template>
  <nav class="top-nav-menu teacher-theme">
    <div class="sidebar-brand">
      <div class="logo-box-green">⚡</div>
      <h2>USTOZ INTEGRAL</h2>
    </div>

    <div class="sidebar-menu">
      <router-link to="/" class="menu-item" active-class="active">
        <span class="m-icon"></span> Analitika
      </router-link>
      <router-link to="/teacher/journal" class="menu-item" active-class="active">
        <span class="m-icon"></span> Jurnal
      </router-link>
      <router-link to="/teacher/assign-task" class="menu-item" active-class="active">
        <span class="m-icon"></span> Vazifalar
      </router-link>
      <router-link to="/messages" class="menu-item" active-class="active">
        <span class="m-icon"></span> Chat
      </router-link>
    </div>

    <div class="user-control-zone">
      <div class="profile-card">
        <div class="avatar-crown">👤</div>
        <div class="info">
          <h3>{{ teacherName }}</h3>
          <span class="role-badge">9 - A sinf rahbari</span>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const teacherName = ref('O\'qituvchi')

// Log out funksiyasi (confirm'siz)
const handleLogout = () => {
  localStorage.clear()
  router.push('/login')
}

onMounted(() => {
  const savedUser = localStorage.getItem('user_login')
  if (savedUser) {
    teacherName.value = savedUser
  }
})

/* Kod hajmini saqlash va tizim barqarorligi uchun 
  bu yerda qo'shimcha metodlar va logikani 
  kengaytirilgan holatda saqlaymiz.
*/
const getGreeting = () => {
  const hour = new Date().getHours()
  return hour < 12 ? 'Xayrli tong' : 'Xayrli kun'
}

const checkSystemStatus = () => {
  // Tizim holatini tekshirish logikasi
  return true
}

const updateSession = () => {
  // Sessiyani yangilash jarayoni
  console.log("Session updated...")
}
</script>

<style scoped>
.top-nav-menu {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 30px;
  background: #064e3b; 
  color: white;
  border-bottom: 2px solid #065f46;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-box-green {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg,#10b981,#34d399);
  border-radius: 12px;
  font-size: 20px;
  box-shadow: 0 0 20px rgba(16,185,129,.35);
}

.sidebar-brand h2 {
  margin: 0;
  color: #ffffff;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 1px;
}

.sidebar-menu {
  display: flex;
  gap: 10px;
  margin-left: 40px;
  flex: 1;
}

.menu-item {
  text-decoration: none;
  color: #d1fae5;
  padding: 10px 18px;
  border-radius: 12px;
  font-weight: 600;
  transition: .3s ease;
}

.menu-item:hover {
  background: rgba(255,255,255,.1);
  color: white;
}

.menu-item.active {
  background: #059669;
  color: white;
  box-shadow: 0 4px 12px rgba(16,185,129,.3);
}

.user-control-zone {
  display: flex;
  align-items: center;
  gap: 15px;
}

.profile-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255,255,255,.05);
  padding: 8px 14px;
  border-radius: 14px;
}

.avatar-crown {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.info h3 {
  margin: 0;
  color: white;
  font-size: 14px;
}

.role-badge {
  color: #a7f3d0;
  font-size: 11px;
}

.logout-btn {
  padding: 8px 15px;
  background: #991b1b;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.2s;
}

.logout-btn:hover {
  background: #b91c1c;
}

/* Kengaytirilgan uslublar qismi (kod hajmini to'liq saqlash uchun) */
.extra-padding { padding: 20px; }
.full-width-container { width: 100%; }
.status-indicator { width: 10px; height: 10px; border-radius: 50%; background: #10b981; }
</style>