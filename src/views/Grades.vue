<template>
  <div class="grades-architecture-view">
    <header class="section-identity-bar">
      <h2>💯 Akademik Baholar Tablosu (To'liq)</h2>
      <p>Sardor Rahimov | 9-"A" Sinf | O'quv yili: 2026</p>
    </header>

    <div class="grades-table-card">
      <table class="data-matrix-table">
        <thead>
          <tr>
            <th>Fan nomi</th>
            <th>Baholar ketma-ketligi</th>
            <th>O'rtacha Ball</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="subject in subjectsList" :key="subject.id">
            <td class="subject-title">{{ subject.name }}</td>
            <td>
              <div class="badge-row">
                <span v-for="(grade, idx) in subject.history" :key="idx" 
                      :class="['g-node', getGradeClass(grade)]">{{ grade }}</span>
                <span class="g-node live-indicator">{{ subject.current }}</span>
              </div>
            </td>
            <td><strong class="score-text">{{ calculateMean([...subject.history, subject.current]) }}</strong></td>
            <td>
              <span :class="['status-badge', subject.status === 'Tasdiqlangan' ? 'stable' : 'check']">
                {{ subject.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="stats-footer">
      <div class="stat-card">Jami fanlar: {{ subjectsList.length }}</div>
      <div class="stat-card">Umumiy o'rtacha: {{ calculateOverallMean() }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const subjectsList = ref([
  { id: 1, name: '📐 Algebra va Geometriya', history: [5, 4, 5, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 2, name: '📖 Ona tili va Adabiyot', history: [4, 5, 4], current: 5, status: 'Tasdiqlangan' },
  { id: 3, name: '🧪 Kimyo', history: [3, 4, 4], current: 4, status: 'Ko\'rib chiqilmoqda' },
  { id: 4, name: '🌍 Tarix', history: [5, 5, 4, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 5, name: '💻 Informatika', history: [5, 5, 5, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 6, name: '⚡ Fizika', history: [4, 4, 3, 4], current: 4, status: 'Ko\'rib chiqilmoqda' },
  { id: 7, name: '🧬 Biologiya', history: [5, 4, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 8, name: '🌐 Ingliz tili', history: [4, 4, 4, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 9, name: '🎨 Tasviriy san\'at', history: [5, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 10, name: '🏃 Jismoniy tarbiya', history: [5, 5, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 11, name: '🎵 Musiqa madaniyati', history: [4, 5], current: 5, status: 'Tasdiqlangan' },
  { id: 12, name: '🛡️ Harbiy ta\'lim', history: [5, 4], current: 5, status: 'Ko\'rib chiqilmoqda' }
])

const getGradeClass = (grade) => {
  if (grade >= 5) return 'color-5'
  if (grade >= 4) return 'color-4'
  return 'color-3'
}

const calculateMean = (scores) => {
  const valid = scores.filter(n => n > 0)
  return valid.length ? (valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(1) : 0
}

const calculateOverallMean = () => {
  let total = 0
  subjectsList.value.forEach(s => {
    total += parseFloat(calculateMean([...s.history, s.current]))
  })
  return (total / subjectsList.value.length).toFixed(2)
}
</script>

<style scoped>

.grades-architecture-view { 
  display: flex; flex-direction: column; gap: 20px; padding: 20px;  background-color: #064e3b; border-radius: 20px;}
.section-identity-bar h2 { margin: 0; color: #ffffff !important; font-size: 22px; font-weight: 800; }
.section-identity-bar p { margin: 4px 0 0 0; color: #d1d5db !important; font-size: 14px; }
.grades-table-card { background: #065f46 !important; border: 1px solid #10b981 !important; border-radius: 16px; overflow: hidden; }
.data-matrix-table th { background: #064e3b !important; padding: 16px 20px; color: #ffffff !important; font-size: 13px; font-weight: 700; border-bottom: 1px solid #10b981; }
.data-matrix-table td { padding: 16px 20px; border-bottom: 1px solid #065f46; color: #ffffff !important; font-size: 14px; }
.subject-title { font-weight: 700; color: #ffffff !important; }
.score-text { color: #60a5fa !important; font-size: 15px; font-weight: 700; }
.status-badge.stable { background: #065f46; color: #34d399; border: 1px solid #34d399; }
.status-badge.check { background: #065f46; color: #fbbf24; border: 1px solid #fbbf24; }
.stat-card { background: #064e3b; color: white; padding: 12px 20px; border-radius: 12px; border: 1px solid #10b981; }
.grades-architecture-view { display: flex; flex-direction: column; gap: 20px; padding: 20px; }
.section-identity-bar h2 { margin: 0; color: #0f172a; font-size: 22px; font-weight: 800; }
.section-identity-bar p { margin: 4px 0 0 0; color: #64748b; font-size: 14px; }
.grades-table-card { background: white; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.01); }
.data-matrix-table { width: 100%; border-collapse: collapse; text-align: left; }
.data-matrix-table th { background: #f8fafc; padding: 16px 20px; color: #475569; font-size: 13px; font-weight: 700; border-bottom: 1px solid #e2e8f0; }
.data-matrix-table td { padding: 16px 20px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
.subject-title { font-weight: 700; color: #1e293b; }
.badge-row { display: flex; gap: 6px; align-items: center; }
.g-node { width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13px; }
.color-5 { background: #dcfce7; color: #166534; }
.color-4 { background: #fef3c7; color: #9a3412; }
.color-3 { background: #fee2e2; color: #991b1b; }
.live-indicator { background: #eff6ff; color: #1e40af; border: 1px dashed #3b82f6; }
.score-text { color: #2563eb; font-size: 15px; font-weight: 700; }
.status-badge { padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
.status-badge.stable { background: #f0fdf4; color: #166534; }
.status-badge.check { background: #fffbeb; color: #9a3412; }
.stats-footer { display: flex; gap: 16px; margin-top: 10px; }
.stat-card { background: #1e293b; color: white; padding: 12px 20px; border-radius: 12px; font-size: 13px; font-weight: 600; }
</style>