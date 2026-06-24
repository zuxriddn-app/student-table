<template>
  <div class="tasks-system-view">
    <header class="tasks-header-wrapper">
      <div class="branding">
        <h2>📋 Uy vazifalari va Mustaqil Ishlar Jurnali</h2>
      
      </div>
      <div class="stats-counter">
        Bajarilgan: {{ completedTasksCount }} / {{ centralizedTasksList.length }}
      </div>
    </header>

    <div class="tasks-stack-layout">
      <div v-for="task in centralizedTasksList" :key="task.id" 
           class="task-node-card" :class="{ finished: task.status }">
        <div class="action-check-box" @click="toggleTaskStatusLocal(task.id)">
          <div class="indicator">{{ task.status ? '✓' : '' }}</div>
        </div>

        <div class="content-segment">
          <div class="meta-row">
            <span class="subject-pill">{{ task.subject }}</span>
            <span class="date-pill">Muddati: {{ task.date }}</span>
          </div>
          <p class="body-text">{{ task.text }}</p>
          <div class="priority-badge" :class="task.priority">{{ task.priority }} ustuvorlik</div>
        </div>
      </div>

      <div v-if="centralizedTasksList.length === 0" class="no-tasks-fallback">
        Hozircha vazifalar mavjud emas.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const centralizedTasksList = ref([
  { id: 1, subject: 'Algebra', text: '5-bob, 12-mashq (Barcha misollar)', date: '15-Iyun', status: false, priority: 'high' },
  { id: 2, subject: 'Ona tili', text: 'Navoiy g\'azallaridan tahlil yozish', date: '16-Iyun', status: false, priority: 'medium' },
  { id: 3, subject: 'Fizika', text: 'Nyuton qonunlariga oid laboratoriya ishi', date: '17-Iyun', status: true, priority: 'high' },
  { id: 4, subject: 'Informatika', text: 'Python tilida dastur tuzish', date: '18-Iyun', status: false, priority: 'low' },
  { id: 5, subject: 'Tarix', text: 'Amir Temur davri haqida referat', date: '20-Iyun', status: false, priority: 'medium' },
  { id: 6, subject: 'Kimyo', text: 'Davriy jadval elementlarini yodlash', date: '21-Iyun', status: false, priority: 'high' },
  { id: 7, subject: 'Biologiya', text: 'Hujayra tuzilishini chizish', date: '22-Iyun', status: false, priority: 'low' },
  { id: 8, subject: 'Ingliz tili', text: 'Essay: My Future Profession', date: '23-Iyun', status: false, priority: 'medium' }
])

const completedTasksCount = computed(() => {
  return centralizedTasksList.value.filter(t => t.status).length
})

const toggleTaskStatusLocal = (id) => {
  const target = centralizedTasksList.value.find(t => t.id === id)
  if (target) {
    target.status = !target.status
  }
}

onMounted(() => {
  // LocalStorage dan yuklash logikasi (agar kerak bo'lsa)
})
</script>

<style scoped>
/* Asosiy fonni to'q yashil qilish */
.tasks-system-view { 
  display: flex; flex-direction: column; gap: 24px; padding: 20px; 
  background: #064e3b; border-radius: 20px; color: white;
}

.tasks-header-wrapper { display: flex; justify-content: space-between; align-items: center; }
.tasks-header-wrapper h2 { margin: 0; color: #ffffff !important; font-weight: 800; }

/* Hisoblagich (Counter) */
.stats-counter { background: #10b981; color: white; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; }

.tasks-stack-layout { display: flex; flex-direction: column; gap: 12px; }

/* Vazifa kartasi */
.task-node-card { 
  background: #065f46; padding: 18px; border-radius: 14px; border: 1px solid #10b981; 
  display: flex; align-items: flex-start; gap: 16px; transition: all 0.2s; 
}
.task-node-card.finished { border-left-color: #34d399; background: #059669; }

/* Checkbox */
.indicator { width: 22px; height: 22px; border: 2px solid #34d399; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: #ffffff; }
.task-node-card.finished .indicator { border-color: #34d399; background: #10b981; }

.content-segment { display: flex; flex-direction: column; gap: 6px; flex: 1; }

/* Badge ranglari */
.subject-pill { 
  font-size: 11px; font-weight: 700; background: #064e3b; 
  color: #a7f3d0; padding: 2px 8px; border-radius: 6px; 
}
.body-text { margin: 0; font-size: 14px; color: #ffffff; font-weight: 600; }
.task-node-card.finished .body-text { text-decoration: line-through; color: #9ca3af; }

/* Ustuvorlik ranglari */
.priority-badge { font-size: 10px; font-weight: 700; text-transform: uppercase; margin-top: 4px; }
.high { color: #f87171; }    /* Ochiqroq qizil */
.medium { color: #fbbf24; }  /* Ochiqroq sariq */
.low { color: #34d399; }     /* Ochiqroq yashil */
</style>