<template>
  <div class="task-publishing-architecture">
    <header class="pub-header">
      <h2>📤 Yangi Amaliy Topshiriq E'lon Qilish</h2>
      <p>O'quvchilar bajarishi majburiy bo'lgan vazifalarni real vaqt rejimida tarqatish moduli</p>
    </header>

    <div class="form-card-container">
      <form @submit.prevent="dispatchTaskToGlobalChannel">
        <div class="form-element">
          <label>Fan Yo'nalishini tanlang</label>
          <select v-model="selectSubject" required>
            <option value="" disabled>Fan yo'nalishini tanlang</option>
            <option value="Algebra va Analiz">Algebra va Analiz</option>
            <option value="Ona tili va imlo">Ona tili va imlo</option>
            <option value="Kimyo va Elementlar">Kimyo va Elementlar</option>
          </select>
        </div>

        <div class="form-element">
          <label>Yakunlash muddati (Deadline)</label>
          <input type="date" v-model="targetDeadlineDate" :min="new Date().toISOString().split('T')[0]" required />
        </div>

        <div class="form-element">
          <label>Vazifaning batafsil bayoni va ko'rsatmalari</label>
          <textarea v-model="taskBodyPayload" rows="6" placeholder="Vazifa tafsilotlarini kiriting..." required></textarea>
        </div>

        <p v-if="showSuccessMessage" class="success-message">
          ✅ Vazifa muvaffaqiyatli tarqatildi!
        </p>


        <button type="submit" class="execute-publish-btn">🚀 Tarqatish kanallariga yuborish</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectSubject = ref('')
const targetDeadlineDate = ref('')
const taskBodyPayload = ref('')
const showSuccessMessage = ref(false) // Vizual xabar uchun o'zgaruvchi

const dispatchTaskToGlobalChannel = () => {
  try {
    const currentTasks = JSON.parse(localStorage.getItem('global_tasks') || '[]')
    
    const newTaskNode = {
      id: Date.now(),
      subject: selectSubject.value,
      text: taskBodyPayload.value,
      date: targetDeadlineDate.value,
      status: false
    }

    currentTasks.unshift(newTaskNode)
    localStorage.setItem('global_tasks', JSON.stringify(currentTasks))

    // Formani tozalash
    taskBodyPayload.value = ''
    targetDeadlineDate.value = ''
    selectSubject.value = '' // Agar bo'sh variant qo'shsangiz

    showSuccessMessage.value = true
    setTimeout(() => { showSuccessMessage.value = false }, 3000)
  } catch (error) {
    console.error("Ma'lumotni saqlashda xatolik:", error)
    alert("Vazifani saqlashda muammo yuz berdi!")
  }
}

</script>

<style scoped>
.task-publishing-architecture { display: flex; flex-direction: column; gap: 20px; max-width: 700px; }
.pub-header h2 { margin: 0; color: #0f172a; font-weight: 800; }
.pub-header p { margin: 4px 0 0 0; color: #64748b; font-size: 14px; }
.form-card-container { background: white; padding: 30px; border-radius: 20px; border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.01); }
.form-element { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
.form-element label { font-size: 13px; font-weight: 700; color: #334155; }
.form-element select, .form-element input, .form-element textarea { padding: 12px; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 14px; outline: none; background: #f8fafc; transition: all 0.2s; }
.form-element select:focus, .form-element input:focus, .form-element textarea:focus { border-color: #3b82f6; background: white; }
.execute-publish-btn { background: #1e293b; color: white; border: none; padding: 14px; border-radius: 10px; font-weight: 700; cursor: pointer; width: 100%; font-size: 14px; transition: background 0.2s; }
.execute-publish-btn:hover { background: #334155; }
.success-message { margin: 0; padding: 12px 0; text-align: center; font-weight: 700; color: #0f766e; }
</style>