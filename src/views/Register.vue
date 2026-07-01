<template>
  <div class="auth-container">
    <div class="glass-card">
      <header class="header">
        <div class="icon-sphere">📝</div>
        <h2>RO'YXATDAN O'TISH</h2>
        <p>Kundalik Smart Pro tizimida yangi hisob yarating</p>
      </header>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="input-grid">
          <div class="field">
            <label>Ism</label>
            <input v-model="regForm.firstName" type="text" placeholder="Ismingiz" required />
          </div>
          <div class="field">
            <label>Familiya</label>
            <input v-model="regForm.lastName" type="text" placeholder="Familiyangiz" required />
          </div>
        </div>

        <div class="field">
          <label>Foydalanuvchi roli</label>
          <select v-model="regForm.role" class="role-select">
            <option value="student">O'quvchi</option>
            <option value="teacher">O'qituvchi</option>
          </select>
        </div>

        <div class="field">
          <label>Login (Identifikator)</label>
          <input v-model="regForm.login" type="text" placeholder="Masalan: ali_2008" required />
        </div>

        <div class="field">
          <label>Parol</label>
          <input v-model="regForm.password" type="password" placeholder="••••••••" required />
        </div>

        <button type="submit" class="submit-btn" :disabled="loading">
          <span v-if="!loading">Hisob yaratish ➔</span>
          <span v-else>Saqlanmoqda...</span>
        </button>
      </form>

      <footer class="footer">
        <p>Profilingiz bormi? <router-link to="/login">Kirish qismiga o'tish</router-link></p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const LOCAL_REGISTERED_USERS_KEY = 'local_registered_users'
const router = useRouter()
const loading = ref(false)

const regForm = ref({
  firstName: '',
  lastName: '',
  login: '',
  password: '',
  role: 'student' // Default o'quvchi
})

const handleRegister = async () => {
  loading.value = true
  try {
    // Sizning MockAPI manzilingiz
    await axios.post('https://6a2f8b22c9776ca6c0c5d4d9.mockapi.io/users', regForm.value)
    
    alert("Muvaffaqiyatli ro'yxatdan o'tdingiz! Endi tizimga kiring.")
    router.push('/login') // Ro'yxatdan o'tgach Login sahifasiga yuboramiz
  } catch (error) {
    console.error("Xatolik:", error)

    // API ishlamasa, foydalanuvchini localStorage ga saqlaymiz
    const savedUsers = JSON.parse(localStorage.getItem(LOCAL_REGISTERED_USERS_KEY) || '[]')
    const newLocalUser = {
      id: Date.now(),
      ...regForm.value
    }
    savedUsers.push(newLocalUser)
    localStorage.setItem(LOCAL_REGISTERED_USERS_KEY, JSON.stringify(savedUsers))

    alert("Tarmoqga ulanishda muammo yuz berdi, lekin hisob mahalliy ravishda saqlandi. Endi tizimga kirishingiz mumkin.")
    router.push('/login')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  display: flex; align-items: center; justify-content: center;
  min-height: 100vh; background: #05140d; padding: 20px;
}
.glass-card {
  background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px);
  padding: 40px; border-radius: 20px; width: 100%; max-width: 450px;
  border: 1px solid rgba(16, 185, 129, 0.2);
}
.header { text-align: center; margin-bottom: 30px; }
.icon-sphere { font-size: 40px; margin-bottom: 10px; }
h2 { color: #10b981; margin: 0; }
p { color: #94a3b8; font-size: 14px; }
.auth-form { display: flex; flex-direction: column; gap: 15px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.input-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
label { font-size: 12px; color: #10b981; font-weight: bold; text-transform: uppercase; }
input, .role-select {
  padding: 12px; background: rgba(0,0,0,0.3); border: 1px solid #1a3a2d;
  border-radius: 8px; color: white; outline: none;
}
input:focus { border-color: #10b981; }
.submit-btn {
  margin-top: 10px; background: #10b981; color: #05140d; border: none;
  padding: 15px; border-radius: 8px; font-weight: bold; cursor: pointer;
}
.submit-btn:disabled { opacity: 0.5; }
.footer { text-align: center; margin-top: 20px; font-size: 13px; }
.footer a { color: #10b981; text-decoration: none; font-weight: bold; }
</style>