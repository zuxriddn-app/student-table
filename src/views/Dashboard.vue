<template>
  <div class="analytics-dashboard-view">
    <header class="view-title-segment">
      <div class="txt-group">
        <h1>Boshqaruv va Monitoring Markazi</h1>
        <p>Xush kelibsiz, <strong>{{ userName }}</strong>! Pedagogik faoliyat va sinf monitoringi tizimi</p>
      </div>
      <div class="action-cluster">
        <button @click="refreshDashboardMetrics" class="refresh-action-btn" :class="{ spinning: isRefreshing }">
          🔄 Ma'lumotlarni Yangilash
        </button>
      </div>
    </header>

    <!-- Yangi: Modal oyna (alert/prompt o'rniga) -->
    <div v-if="showEventModal" class="modal-overlay">
      <div class="modal-content">
        <h3>Kunni kiriting (1-30)</h3>
        <input v-model="newEventDay" type="number" placeholder="1-30" class="modal-input" />
        <div class="modal-btns">
          <button @click="confirmAddEvent" class="save-btn">Saqlash</button>
          <button @click="showEventModal = false" class="close-btn">Yopish</button>
        </div>
      </div>
    </div>

    <section class="metrics-infographics-grid">
      <template v-if="userRole === 'teacher'">
        <div class="infographic-card gold-gradient">
          <div class="meta-info">
            <span class="tag">Bugungi dars yuklamasi</span>
            <h3>Darslar Rejasi</h3>
            <p class="num">4 / 6 <span>soat</span></p>
          </div>
          <div class="card-icon-illustration">📅</div>
        </div>
        <div class="infographic-card emerald-gradient">
          <div class="meta-info">
            <span class="tag">Jurnal nazorati</span>
            <h3>Baholanganlar</h3>
            <p class="num">28 <span>o'quvchi</span></p>
          </div>
          <div class="card-icon-illustration">📝</div>
        </div>
      </template>

      <template v-else>
        <div class="infographic-card blue-gradient">
          <div class="meta-info">
            <span class="tag">Muvaffaqiyat</span>
            <h3>GPA Ko'rsatkich</h3>
            <p class="num">4.92 / 5.0</p>
          </div>
          <div class="card-icon-illustration">📈</div>
        </div>
        <div class="infographic-card emerald-gradient">
          <div class="meta-info">
            <span class="tag">Davomat</span>
            <h3>Faol Ishtirok</h3>
            <p class="num">98.4%</p>
          </div>
          <div class="card-icon-illustration">👥</div>
        </div>
      </template>
    </section>

    <div class="dashboard-double-layout">
      <div class="feed-section-card">
        <div class="card-header-with-actions">
          <h3>📢 Ma'muriy E'lonlar</h3>
          <span class="count-indicator">Jami: {{ operationalBulletins.length }} ta</span>
        </div>
        <div class="bulletins-stack">
          <div v-for="bulletin in operationalBulletins" :key="bulletin.id" class="bulletin-node">
            <h4>{{ bulletin.title }}</h4>
            <p>{{ bulletin.description }}</p>
            <button @click="archiveBulletin(bulletin.id)" class="archive-action-node-btn">Yopish ✕</button>
          </div>
        </div>
      </div>

      <div class="side-widgets-column">
        <div class="interactive-mini-calendar">
          <div class="cal-header">
            <h4>📅 Reja Taqvim - Iyun 2026</h4>
            <button @click="showEventModal = true" class="add-event-btn">+ Qo'shish</button>
          </div>
          <div class="cal-grid-days">
            <span v-for="day in 30" :key="day" class="day-cell" :class="{ 'has-event': hasEvent(day) }">
              {{ day }}
            </span>
          </div>
        </div>
        <div class="system-logs-widget">
          <h4>⚙️ Real-time Activity Stream</h4>
          <p class="log-entry"><code>[19:20:11]</code> Tizim holati barqaror.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isRefreshing = ref(false)
const userName = ref('Foydalanuvchi')
const userRole = ref('teacher')
const events = ref([{ date: 13, title: 'Imtihon' }]); 
const operationalBulletins = ref([{ id: 1, title: 'Yakuniy Attestatsiya', description: 'Jadval tasdiqlandi.' }])

// Modal uchun o'zgaruvchilar
const showEventModal = ref(false)
const newEventDay = ref(null)

onMounted(() => {
  userName.value = localStorage.getItem('user_login') || 'Foydalanuvchi'
  userRole.value = localStorage.getItem('user_role') || 'teacher'
})

const hasEvent = (day) => events.value.some(e => e.date === day);

// Yangi logikali funksiya
const confirmAddEvent = () => {
  const day = parseInt(newEventDay.value);
  if (day && day > 0 && day <= 30) {
    events.value.push({ date: day, title: 'Yangi reja' });
    showEventModal.value = false;
    newEventDay.value = null;
  }
};

const refreshDashboardMetrics = () => { isRefreshing.value = true; setTimeout(() => isRefreshing.value = false, 1000) };
const archiveBulletin = (id) => { operationalBulletins.value = operationalBulletins.value.filter(b => b.id !== id) };
</script>

<style scoped>
/* Modal uslublari qo'shildi */
.modal-overlay { position: fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:999; }
.modal-content { background:#064e3b; padding:20px; border-radius:15px; width:300px; display:flex; flex-direction:column; gap:10px; }
.modal-input { padding:8px; border-radius:5px; border:none; }
.modal-btns { display:flex; gap:10px; }
.save-btn { background:#10b981; color:white; border:none; padding:8px; flex:1; border-radius:5px; cursor:pointer; }
.close-btn { background:#991b1b; color:white; border:none; padding:8px; flex:1; border-radius:5px; cursor:pointer; }

.analytics-dashboard-view { display: flex; flex-direction: column; gap: 24px; padding: 20px; color: white; }
.view-title-segment, .feed-section-card, .interactive-mini-calendar, .system-logs-widget { 
  background: #064e3b !important; border: 1px solid #065f46 !important; border-radius: 20px; padding: 24px; 
}
.metrics-infographics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
.infographic-card { border-radius: 20px; padding: 20px; color: white; position: relative; overflow: hidden; min-height: 120px; }
.gold-gradient { background: linear-gradient(135deg, #b45309, #d97706); }
.emerald-gradient { background: linear-gradient(135deg, #065f46, #059669); }
.blue-gradient { background: linear-gradient(135deg, #1e40af, #2563eb); }
.bulletin-node { background: #065f46; padding: 15px; border-radius: 12px; margin-bottom: 10px; }
.add-event-btn { background: #10b981; color: white; border: none; padding: 5px 10px; border-radius: 6px; cursor: pointer; }
.cal-grid-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin-top: 10px; }
.day-cell { background: #059669; padding: 5px; border-radius: 4px; text-align: center; font-size: 12px; }
.day-cell.has-event { background: #f59e0b !important; font-weight: bold; }
.refresh-action-btn.spinning { animation: spin 1s linear infinite; }
@keyframes spin { 100% { transform: rotate(360deg); } }
</style>