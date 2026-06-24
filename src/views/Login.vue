<template>
  <div class="login-gate-container">
    <div class="background-decorations">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>

    <div class="glass-login-card">
      <header class="card-header-branding">
        <div class="brand-sphere animated-pulse">🔐</div>
        <h2>KUNDALIK PORTAL</h2>
        <p>Yagona xavfsiz avtorizatsiya boshqaruv markazi</p>
      </header>

      <div class="tab-switcher-container">
        <button 
          type="button" 
          :class="{ selected: activeRoleTab === 'student' }" 
          @click="changeRoleContext('student')"
        >
          👨‍🎓 O'quvchi Portali
        </button>
        <button 
          type="button" 
          :class="{ selected: activeRoleTab === 'teacher' }" 
          @click="changeRoleContext('teacher')"
        >
          👩‍🏫 Ustozlar Markazi
        </button>
      </div>

      <form @submit.prevent="processAuthentication" class="interactive-form">
        
        <div class="field-container" :class="{ 'has-error': loginInputError }">
          <label>Foydalanuvchi Identifikatori (ID / Login)</label>
          <div class="input-with-icon-wrapper">
            <span class="input-icon">👤</span>
            <input 
              v-model="formLogin" 
              type="text" 
              placeholder="Masalan: student2026 yoki teacher_malika" 
              @input="validateLoginInputField"
              required 
            />
          </div>
          <span v-if="loginInputError" class="field-error-msg">{{ loginInputError }}</span>
        </div>

        <div class="field-container" :class="{ 'has-error': passwordInputError }">
          <label>Tizim Paroli</label>
          <div class="input-with-icon-wrapper">
            <span class="input-icon">🔑</span>
            <input 
              v-model="formPassword" 
              :type="isPasswordVisible ? 'text' : 'password'" 
              placeholder="••••••••••••" 
              @input="validatePasswordInputField"
              required 
            />
            <span class="toggle-visibility-eye" @click="isPasswordVisible = !isPasswordVisible">
              {{ isPasswordVisible ? '👁️' : '🕶️' }}
            </span>
          </div>
          <span v-if="passwordInputError" class="field-error-msg">{{ passwordInputError }}</span>
        </div>

        <div class="captcha-verification-box">
          <div class="captcha-question">
            Xavfsizlik testi: <strong>{{ captchaNum1 }} + {{ captchaNum2 }} = ?</strong>
          </div>
          <input 
            v-model.number="userCaptchaAnswer" 
            type="number" 
            placeholder="Javobni yozing..." 
            required 
            class="captcha-input"
          />
        </div>

        <div class="additional-auth-options">
          <label class="checkbox-label">
            <input type="checkbox" v-model="rememberMeCheckbox" />
            <span>Meni tizimda eslab qol</span>
          </label>
          <a href="#" @click.prevent="triggerPasswordRecovery" class="forgot-password-link">Parolni unutdingizmi?</a>
        </div>

        <button type="submit" class="execute-login-btn" :disabled="authLoading || !!loginInputError || !!passwordInputError">
          <div v-if="!authLoading" class="btn-content">
            <span>Tizimga Xavfsiz Kirish</span>
            <span class="arrow">➔</span>
          </div>
          <div v-else class="spinner-loader">
            <span class="loading-dot"></span>
            <span class="loading-dot"></span>
            <span class="loading-dot"></span>
          </div>
        </button>

        <transition name="shake">
          <div v-if="authGlobalError" class="error-alert-banner">
            <div class="err-icon">⚠️</div>
            <div class="err-text">
              <strong>Avtorizatsiya xatosi:</strong>
              <p>{{ authGlobalError }}</p>
            </div>
          </div>
        </transition>
      </form>
             <p style="text-align: center; color: #94a3b8; margin-top: 20px;">
                  Hisobingiz yo'qmi? 
            <router-link to="/register" style="color: #10b981; font-weight: bold;">Ro'yxatdan o'ting</router-link>
               </p>
      <footer class="login-card-footer">
        <p>© 2026 Kundalik Smart Pro Inc. Barcha huquqlar himoyalangan.</p>
        <p class="crypto-tag">AES-256 Shifrlangan Aloqa Kanali</p>
      </footer>
    </div>
  </div>
</template>

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const emit = defineEmits(['login-success'])
const router = useRouter()

const activeRoleTab = ref('student')
const formLogin = ref('')
const formPassword = ref('')
const isPasswordVisible = ref(false)
const rememberMeCheckbox = ref(false)
const authLoading = ref(false)

const captchaNum1 = ref(0)
const captchaNum2 = ref(0)
const userCaptchaAnswer = ref(null)

const loginInputError = ref('')
const passwordInputError = ref('')
const authGlobalError = ref('')

const generateFreshCaptcha = () => {
  captchaNum1.value = Math.floor(Math.random() * 10) + 1
  captchaNum2.value = Math.floor(Math.random() * 10) + 1
}

const changeRoleContext = (role) => {
  activeRoleTab.value = role
  authGlobalError.value = ''
  formLogin.value = ''
  formPassword.value = ''
}

const validateLoginInputField = () => {
  if (formLogin.value.trim().length > 0 && formLogin.value.trim().length < 4) {
    loginInputError.value =
      "Identifikator kamida 4 ta belgidan iborat bo'lishi shart!"
  } else {
    loginInputError.value = ''
  }
}

const validatePasswordInputField = () => {
  if (formPassword.value.length > 0 && formPassword.value.length < 6) {
    passwordInputError.value =
      "Xavfsizlik paroli kamida 6 ta belgidan iborat bo'lishi shart!"
  } else {
    passwordInputError.value = ''
  }
}

const triggerPasswordRecovery = () => {
  alert(
    "Parolni tiklash uchun maktabingiz administratoriga yoki sinf rahbaringizga murojaat qiling."
  )
}

const processAuthentication = async () => {
  authGlobalError.value = ''

  const correctSum = captchaNum1.value + captchaNum2.value

  if (Number(userCaptchaAnswer.value) !== correctSum) {
    authGlobalError.value =
      "Kiritilgan captcha javobi noto'g'ri. Iltimos, qaytadan hisoblang."

    generateFreshCaptcha()
    userCaptchaAnswer.value = null
    return
  }

  authLoading.value = true

  try {
    const response = await axios.get(
      'https://6a2f8b22c9776ca6c0c5d4d9.mockapi.io/users/user'
    )

    const user = response.data.find(
      (item) =>
        item.login === formLogin.value &&
        item.password === formPassword.value
    )

    if (!user) {
      authGlobalError.value = "Login yoki parol noto'g'ri."
      generateFreshCaptcha()
      return
    }

    localStorage.setItem('user_login', user.login)
    localStorage.setItem('user_data', JSON.stringify(user))
    localStorage.setItem('kundalik_token', `token_${user.id}`)
    localStorage.setItem('user_role', activeRoleTab.value)
    localStorage.setItem('session_start', Date.now().toString())

    if (rememberMeCheckbox.value) {
      localStorage.setItem('saved_login_hint', user.login)
    }

    emit('login-success')
    router.push('/')
  } catch (error) {
    console.error(error)
    authGlobalError.value = "Server bilan bog'lanib bo'lmadi."
  } finally {
    authLoading.value = false
  }
}

onMounted(() => {
  generateFreshCaptcha()

  const hint = localStorage.getItem('saved_login_hint')

  if (hint) {
    formLogin.value = hint
    rememberMeCheckbox.value = true
  }
})

</script>
```


<style scoped>
/* Asosiy fonni to'q yashilga o'tkazish */
.login-gate-container { display: flex; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(135deg, #064e3b 0%, #022c22 100%); padding: 24px; position: relative; overflow: hidden; font-family: 'Inter', sans-serif; }

/* Dekoratsiyalar rangini yashilga o'tkazish */
.circle-1 { background: #059669; }
.circle-2 { background: #047857; }
.circle-3 { background: #065f46; }

/* Karta va elementlar rangini yashilga moslash */
.glass-login-card { background: rgba(255, 255, 255, 0.98); padding: 48px; border-radius: 28px; width: 100%; max-width: 460px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); border: 1px solid rgba(255,255,255,0.2); z-index: 5; display: flex; flex-direction: column; gap: 24px; box-sizing: border-box; }
.card-header-branding h2 { margin: 0; color: #064e3b; font-weight: 900; font-size: 24px; letter-spacing: -0.75px; }

/* Tugmalar va faol holatlar */
.tab-switcher-container button.selected { background: #064e3b; color: white; box-shadow: 0 4px 12px rgba(6, 78, 59, 0.3); }
.input-with-icon-wrapper input:focus { border-color: #059669; box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.1); }
.captcha-question strong { color: #059669; font-size: 15px; }
.checkbox-label input { accent-color: #059669; }
.forgot-password-link { color: #059669; text-decoration: none; font-weight: 600; }

/* "Kirish" tugmasi */
.execute-login-btn { margin-top: 8px; background: #064e3b; color: white; border: none; padding: 16px; border-radius: 12px; font-weight: 700; font-size: 15px; cursor: pointer; transition: all 0.2s; display: flex; justify-content: center; align-items: center; position: relative; overflow: hidden; }
.execute-login-btn:hover { background: #065f46; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(6, 78, 59, 0.2); }

/* Footer va boshqalar */
.crypto-tag { color: #059669 !important; font-weight: 700 !important; margin-top: 4px !important; text-transform: uppercase; letter-spacing: 0.5px; }

/* Qolgan CSS qismlari avvalgidek qoladi */
.background-decorations { position: absolute; width: 100%; height: 100%; top: 0; left: 0; pointer-events: none; z-index: 1; }
.circle { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.15; }
.circle-1 { width: 400px; height: 400px; top: -100px; left: -100px; }
.circle-2 { width: 500px; height: 500px; bottom: -150px; right: -150px; }
.circle-3 { width: 300px; height: 300px; top: 40%; left: 50%; }
.card-header-branding { text-align: center; }
.brand-sphere { font-size: 36px; background: #f3f4f6; display: inline-flex; padding: 14px; border-radius: 50%; margin-bottom: 14px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); }
.card-header-branding p { margin: 6px 0 0 0; color: #4b5563; font-size: 14px; line-height: 1.4; }
.tab-switcher-container { display: flex; background: #f3f4f6; padding: 6px; border-radius: 14px; gap: 4px; border: 1px solid #e5e7eb; }
.tab-switcher-container button { flex: 1; padding: 12px; border: none; border-radius: 10px; background: transparent; cursor: pointer; font-weight: 700; font-size: 13px; color: #4b5563; transition: all 0.25s ease; }
.interactive-form { display: flex; flex-direction: column; gap: 20px; }
.field-container { display: flex; flex-direction: column; gap: 8px; position: relative; }
.field-container label { font-size: 12px; font-weight: 700; color: #374151; letter-spacing: 0.3px; text-transform: uppercase; }
.input-with-icon-wrapper { position: relative; display: flex; align-items: center; }
.input-icon { position: absolute; left: 14px; font-size: 16px; color: #9ca3af; pointer-events: none; }
.input-with-icon-wrapper input { width: 100%; padding: 14px 14px 14px 44px; border: 1px solid #d1d5db; border-radius: 12px; font-size: 14px; outline: none; transition: all 0.2s; box-sizing: border-box; color: #111827; font-weight: 500; background: #f9fafb; }
.toggle-visibility-eye { position: absolute; right: 14px; cursor: pointer; font-size: 16px; user-select: none; opacity: 0.7; }
.toggle-visibility-eye:hover { opacity: 1; }
.field-error-msg { font-size: 11px; color: #dc2626; font-weight: 600; margin-top: 2px; }
.field-container.has-error input { border-color: #ef4444; background: #fef2f2; }
.captcha-verification-box { background: #f3f4f6; padding: 14px; border-radius: 12px; border: 1px solid #e5e7eb; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.captcha-input { width: 100px; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; text-align: center; font-weight: 700; outline: none; }
.additional-auth-options { display: flex; justify-content: space-between; align-items: center; font-size: 13px; }
.checkbox-label { display: flex; align-items: center; gap: 8px; cursor: pointer; color: #4b5563; font-weight: 500; }
.execute-login-btn:disabled { background: #9ca3af; cursor: not-allowed; transform: none; box-shadow: none; }
.btn-content { display: flex; align-items: center; gap: 8px; }
.spinner-loader { display: flex; gap: 6px; }
.loading-dot { width: 8px; height: 8px; background: white; border-radius: 50%; animation: blink 1.4s infinite both; }
.loading-dot:nth-child(2) { animation-delay: 0.2s; }
.loading-dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes blink { 0%, 80%, 100% { opacity: 0.2; } 40% { opacity: 1; } }
.error-alert-banner { display: flex; gap: 12px; background: #fef2f2; border: 1px solid #fca5a5; padding: 14px; border-radius: 12px; align-items: flex-start; }
.err-icon { font-size: 18px; }
.err-text strong { font-size: 13px; color: #991b1b; display: block; }
.err-text p { margin: 2px 0 0 0; font-size: 12px; color: #b91c1c; font-weight: 500; line-height: 1.4; }
.login-card-footer { text-align: center; border-top: 1px solid #e5e7eb; padding-top: 16px; margin-top: 8px; }
.login-card-footer p { margin: 0; font-size: 11px; color: #9ca3af; font-weight: 500; }
</style>