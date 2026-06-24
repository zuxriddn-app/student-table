<template>
  <nav class="top-nav-menu student-theme">
    <div class="sidebar-brand">
      <div class="logo-box"></div>
      <h2></h2>
    </div>

    <div class="sidebar-menu">
      <router-link to="/" class="menu-item" active-class="active">Panel boshqaruvi</router-link>
      <router-link to="/grades" class="menu-item" active-class="active">Mening Baholarim</router-link>
      <router-link to="/schedule" class="menu-item" active-class="active">Dars Jadvali</router-link>
      <router-link to="/tasks" class="menu-item" active-class="active">Uy Vazifalari</router-link>
      <router-link to="/messages" class="menu-item" active-class="active">Xabarlashuv tizimi</router-link>
    </div>

    <div class="user-control-zone">
      <div class="student-profile-card">
        <div class="avatar-ring">👤</div>
        <div class="info">
          <h3>{{ studentName }}</h3>
          <span class="class-badge">9 - "A" sinf o'quvchisi</span>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const studentName = ref('Foydalanuvchi')

const handleLogout = () => {
  localStorage.removeItem('kundalik_token')
  localStorage.removeItem('user_role')
  localStorage.removeItem('user_login')
  router.push('/login')
}

onMounted(() => {
  const savedUser = localStorage.getItem('user_login')
  if (savedUser) studentName.value = savedUser
})
</script>

<style scoped>
.top-nav-menu { display: flex; align-items: center; gap: 30px; padding: 10px 20px; background: var(--panel-bg); width: 100%; }
.sidebar-brand { display: flex; align-items: center; gap: 10px; }
.logo-box { font-size: 20px; background: #10b981; padding: 5px; border-radius: 8px; }
.sidebar-brand h2 { font-size: 16px; margin: 0; color: #fff; }
.sidebar-menu { display: flex; gap: 10px; flex: 1; }
.menu-item { display: flex; align-items: center; gap: 8px; padding: 10px 15px; color: #a7f3d0; text-decoration: none; font-weight: 600; font-size: 14px; border-radius: 8px; }
.menu-item:hover { background: #064e3b; color: #fff; }
.menu-item.active { background: #10b981; color: #05140d; }
.user-control-zone { display: flex; align-items: center; gap: 20px; }
.student-profile-card { display: flex; align-items: center; gap: 10px; background: rgba(255,255,255,0.05); padding: 5px 15px; border-radius: 10px; }
.avatar-ring { font-size: 18px; }
.info h3 { margin: 0; font-size: 13px; color: #fff; }
.class-badge { font-size: 10px; color: #94a3b8; }
.logout-btn { padding: 8px 16px; background: #7f1d1d; border: none; color: #fecaca; border-radius: 8px; cursor: pointer; font-weight: 700; }
.logout-btn:hover { background: #991b1b; color: #fff; }
</style>