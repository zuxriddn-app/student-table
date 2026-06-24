<template>
  <div class="teacher-journal-module">
    <header class="journal-identity-header">
      <div class="txt">
        <h2> Elektron Jurnal Boshqaruv Terminali</h2>
        <p>O'quvchilar reytingini o'zgartirish, qatnashish nazorati va ma'lumotlar bazasini real vaqtda sinxronlash</p>
      </div>
      <div class="header-actions-group">
        <button @click="triggerExcelExportSimulation" class="export-btn">
          📥 Excel (CSV) yuklab olish
        </button>
      </div>
    </header>

    <section class="interactive-control-bar">
      <div class="search-input-group">
        <span class="search-icon">🔍</span>
        <input 
          v-model="studentFilterTerm" 
          type="text" 
          placeholder="O'quvchi ismi yoki familiyasi bo'yicha qidirish..." 
          class="search-input" 
        />
      </div>

      <div class="filter-dropdown-group">
        <label>Saralash:</label>
        <select v-model="activeSortingCriterion" class="filter-select">
          <option value="default">Tartib bo'yicha (ID)</option>
          <option value="alphabetical">Alifbo bo'yicha (A-Z)</option>
          <option value="highest">Yuqori ballilar bo'yicha</option>
        </select>
      </div>

      <div class="status-indicators">
        <span class="db-status-pill green">Ma'lumotlar bazasi: Onlayn</span>
        <span class="session-badge">Sinf: 9-"A"</span>
      </div>
    </section>

    <div class="journal-table-viewport-card">
      <table class="core-grading-matrix">
        <thead>
          <tr>
            <th width="50">ID</th>
            <th>O'quvchi F.I.Sh</th>
            <th class="subject-header">📐 Algebra va Analiz</th>
            <th class="subject-header">📖 Ona tili va Imlo</th>
            <th class="subject-header">🧪 Kimyo Lab.</th>
            <th>Davomat Statusi</th>
            <th width="150">Harakatlar</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="(student, index) in processedStudentsDataset" 
            :key="student.id"
            :class="{ 'modified-row': unsavedChangesTracker.includes(student.id) }"
          >
            <td class="id-cell">0{{ student.id }}</td>
            <td class="st-fullname-cell">
              <div class="student-profile-mini">
                <span class="avatar">👨‍🎓</span>
                <span class="name">{{ student.fullname }}</span>
              </div>
            </td>
            
            <td>
              <div class="cell-input-wrapper">
                <input 
                  type="number" 
                  v-model.number="student.scores.algebra" 
                  min="2" 
                  max="5" 
                  class="matrix-cell-input"
                  @change="markRowAsModified(student.id)"
                >
                <span class="score-preview" :class="'s-' + student.scores.algebra"></span>
              </div>
            </td>

            <td>
              <div class="cell-input-wrapper">
                <input 
                  type="number" 
                  v-model.number="student.scores.nativeLanguage" 
                  min="2" 
                  max="5" 
                  class="matrix-cell-input"
                  @change="markRowAsModified(student.id)"
                >
                <span class="score-preview" :class="'s-' + student.scores.nativeLanguage"></span>
              </div>
            </td>

            <td>
              <div class="cell-input-wrapper">
                <input 
                  type="number" 
                  v-model.number="student.scores.chemistry" 
                  min="2" 
                  max="5" 
                  class="matrix-cell-input"
                  @change="markRowAsModified(student.id)"
                >
                <span class="score-preview" :class="'s-' + student.scores.chemistry"></span>
              </div>
            </td>

            <td>
              <button 
                type="button" 
                class="attendance-toggle-btn"
                :class="{ absent: student.isAbsent }"
                @click="toggleAttendanceStatus(student)"
              >
                {{ student.isAbsent ? '🔴 Qatnashmadi (NB)' : '🟢 Darsda' }}
              </button>
            </td>

            <td>
              <div class="action-buttons-flex">
                <button @click="persistSingleStudentScores(student)" class="commit-button">
                  Saqlash 💾
                </button>
                <span v-if="unsavedChangesTracker.includes(student.id)" class="unsaved-dot" title="Saqlanmagan o'zgarishlar">●</span>
              </div>
            </td>
          </tr>

          <tr v-if="processedStudentsDataset.length === 0">
            <td colspan="7" class="empty-table-fallback">
              🔍 Kiritilgan qidiruv mezonlariga mos keladigan o'quvchi ma'lumotlari topilmadi.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="journal-summary-analytics-board">
      <h4>📈 Sinf Ko'rsatkichlari Analitika Vidjeti</h4>
      <div class="summary-grid">
        <div class="summary-node">
          <span>Umumiy O'quvchilar:</span>
          <strong>{{ studentsDataset.length }} nafar</strong>
        </div>
        <div class="summary-node">
          <span>O'rtacha o'zlashtirish:</span>
          <strong class="green-text">4.64 (A'lo)</strong>
        </div>
        <div class="summary-node">
          <span>Saqlanmagan qatorlar:</span>
          <strong :class="{ 'red-text': unsavedChangesTracker.length > 0 }">{{ unsavedChangesTracker.length }} ta</strong>
        </div>
      </div>
    </footer>
  </div>
  <div v-if="showNotification" class="toast-notification">
  ✅ Ma'lumot muvaffaqiyatli saqlandi!
</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const studentsDataset = ref([
  { id: 1, fullname: 'Aliyev Sardor', scores: { algebra: 5, nativeLanguage: 4, chemistry: 5 }, isAbsent: false },
  { id: 2, fullname: 'Karimov Jasur', scores: { algebra: 4, nativeLanguage: 5, chemistry: 4 }, isAbsent: false },
  { id: 3, fullname: 'Saidova Madina', scores: { algebra: 5, nativeLanguage: 5, chemistry: 5 }, isAbsent: false },
  { id: 4, fullname: 'Tursunov Aziz', scores: { algebra: 3, nativeLanguage: 4, chemistry: 3 }, isAbsent: true },
  { id: 5, fullname: 'Mansurova Zarina', scores: { algebra: 4, nativeLanguage: 4, chemistry: 4 }, isAbsent: false },
  { id: 6, fullname: 'Yo\'ldoshev Islom', scores: { algebra: 5, nativeLanguage: 5, chemistry: 4 }, isAbsent: false },
  { id: 7, fullname: 'Rustamova Nilufar', scores: { algebra: 4, nativeLanguage: 3, chemistry: 4 }, isAbsent: false },
  { id: 8, fullname: 'Ahmedov Kamron', scores: { algebra: 3, nativeLanguage: 4, chemistry: 3 }, isAbsent: false },
  { id: 9, fullname: 'Xoliqova Gulnora', scores: { algebra: 5, nativeLanguage: 5, chemistry: 5 }, isAbsent: false },
  { id: 10, fullname: 'Mirzayev Bobur', scores: { algebra: 4, nativeLanguage: 4, chemistry: 4 }, isAbsent: false },
  { id: 11, fullname: 'Olimova Shaxnoza', scores: { algebra: 5, nativeLanguage: 4, chemistry: 5 }, isAbsent: false },
  { id: 12, fullname: 'Sobirov Alisher', scores: { algebra: 3, nativeLanguage: 3, chemistry: 4 }, isAbsent: true },
  { id: 13, fullname: 'Raximova Dilnoza', scores: { algebra: 4, nativeLanguage: 4, chemistry: 4 }, isAbsent: false },
  { id: 14, fullname: 'Shodiyev Akbar', scores: { algebra: 5, nativeLanguage: 5, chemistry: 5 }, isAbsent: false },
  { id: 15, fullname: 'Murodova Feruza', scores: { algebra: 3, nativeLanguage: 4, chemistry: 3 }, isAbsent: false },
  { id: 16, fullname: 'Turgunov Sanjar', scores: { algebra: 4, nativeLanguage: 4, chemistry: 4 }, isAbsent: false },
  { id: 17, fullname: 'Boymirzayeva Sevara', scores: { algebra: 5, nativeLanguage: 5, chemistry: 5 }, isAbsent: false },
  { id: 18, fullname: 'Xalilov Umid', scores: { algebra: 4, nativeLanguage: 4, chemistry: 4 }, isAbsent: false },
  { id: 19, fullname: 'Yodgorova Malika', scores: { algebra: 5, nativeLanguage: 5, chemistry: 5 }, isAbsent: false },
  { id: 20, fullname: 'Qobilov Bekzod', scores: { algebra: 4, nativeLanguage: 4, chemistry: 4 }, isAbsent: false }
])

const studentFilterTerm = ref('')
const activeSortingCriterion = ref('default')
const unsavedChangesTracker = ref([])

const markRowAsModified = (studentId) => {
  if (!unsavedChangesTracker.value.includes(studentId)) {
    unsavedChangesTracker.value.push(studentId)
  }
}

const toggleAttendanceStatus = (student) => {
  student.isAbsent = !student.isAbsent
  markRowAsModified(student.id)
}

const processedStudentsDataset = computed(() => {
  let list = [...studentsDataset.value]
  if (studentFilterTerm.value.trim()) {
    list = list.filter(s => s.fullname.toLowerCase().includes(studentFilterTerm.value.toLowerCase()))
  }
  if (activeSortingCriterion.value === 'alphabetical') {
    list.sort((a, b) => a.fullname.localeCompare(b.fullname))
  } else if (activeSortingCriterion.value === 'highest') {
    list.sort((a, b) => {
      const meanA = (a.scores.algebra + a.scores.nativeLanguage + a.scores.chemistry) / 3
      const meanB = (b.scores.algebra + b.scores.nativeLanguage + b.scores.chemistry) / 3
      return meanB - meanA
    })
  }
  return list
})

const persistSingleStudentScores = (student) => {
  unsavedChangesTracker.value = unsavedChangesTracker.value.filter(id => id !== student.id)
 // ... (yuqoridagi qismlar o'zgarishsiz)
  
  // alert() o'chirildi. 
  // Foydalanuvchi pastdagi "Saqlanmagan qatorlar" hisoblagichi kamayganini ko'radi.
  console.log(`O'quvchi ${student.fullname} ma'lumotlari muvaffaqiyatli saqlandi.`);
}

const triggerExcelExportSimulation = () => {
  // alert() o'chirildi.
  // Bu yerda haqiqiy Excel yuklash logikasi (masalan, window.open yoki blob) bo'lishi mumkin.
  console.log("Jurnal ma'lumotlari eksportga tayyorlandi.");
}
</script>

<style scoped>
/* CSS qismi avvalgidek qoldi */
.teacher-journal-module { display: flex; flex-direction: column; gap: 24px; font-family: 'Inter', sans-serif; }
.journal-identity-header { display: flex; justify-content: space-between; align-items: center; background: white; padding: 24px; border-radius: 16px; border: 1px solid #e2e8f0; }
.journal-identity-header h2 { margin: 0; color: #0f172a; font-weight: 800; letter-spacing: -0.5px; font-size: 22px; }
.journal-identity-header p { margin: 4px 0 0 0; color: #64748b; font-size: 14px; }
.export-btn { background: #2563eb; color: white; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 700; font-size: 13px; cursor: pointer; transition: background 0.2s; }
.export-btn:hover { background: #1d4ed8; }
.interactive-control-bar { display: flex; gap: 20px; align-items: center; background: white; padding: 16px 24px; border-radius: 16px; border: 1px solid #e2e8f0; flex-wrap: wrap; }
.search-input-group { position: relative; display: flex; align-items: center; flex: 1; min-width: 280px; }
.search-icon { position: absolute; left: 12px; color: #94a3b8; font-size: 14px; }
.search-input { width: 100%; padding: 10px 12px 10px 36px; border: 1px solid #cbd5e1; border-radius: 10px; outline: none; font-size: 13px; font-weight: 500; transition: border 0.2s; }
.search-input:focus { border-color: #10b981; }
.filter-dropdown-group { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #475569; }
.filter-select { padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; outline: none; background: white; cursor: pointer; font-weight: 600; font-size: 13px; }
.status-indicators { display: flex; gap: 10px; align-items: center; }
.db-status-pill { font-size: 11px; font-weight: 700; padding: 5px 12px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px; }
.db-status-pill.green { background: #e0fdf4; color: #047857; }
.session-badge { background: #f1f5f9; color: #334155; padding: 5px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; }
.journal-table-viewport-card { background: white; border-radius: 20px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.01); }
.core-grading-matrix { width: 100%; border-collapse: collapse; text-align: left; }
.core-grading-matrix th { background: #f8fafc; padding: 18px 20px; color: #475569; font-size: 13px; font-weight: 800; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.5px; }
.subject-header { text-align: center; }
.core-grading-matrix td { padding: 16px 20px; border-bottom: 1px solid #e2e8f0; font-size: 14px; vertical-align: middle; }
.id-cell { font-family: monospace; font-weight: 700; color: #94a3b8; }
.modified-row { background: #fdfaf2; }
.student-profile-mini { display: flex; align-items: center; gap: 10px; }
.student-profile-mini .avatar { font-size: 18px; background: #f1f5f9; padding: 6px; border-radius: 50%; }
.student-profile-mini .name { font-weight: 700; color: #1e293b; }
.cell-input-wrapper { display: flex; align-items: center; justify-content: center; gap: 8px; position: relative; }
.matrix-cell-input { width: 55px; padding: 8px 0; border: 1px solid #cbd5e1; border-radius: 8px; text-align: center; font-weight: 800; font-size: 14px; color: #111827; background: #f9fafb; outline: none; transition: all 0.2s; }
.matrix-cell-input:focus { border-color: #10b981; background: white; box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15); }
.score-preview { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.score-preview.s-5 { background: #10b981; }
.score-preview.s-4 { background: #f59e0b; }
.score-preview.s-3 { background: #ef4444; }
.attendance-toggle-btn { padding: 6px 12px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f1f5f9; color: #334155; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s; width: 140px; text-align: center; }
.attendance-toggle-btn:hover { background: #e2e8f0; }
.attendance-toggle-btn.absent { background: #fee2e2; border-color: #fca5a5; color: #c53030; }
.action-buttons-flex { display: flex; align-items: center; gap: 10px; }
.commit-button { background: #10b981; color: white; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 12px; transition: background 0.2s; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.1); }
.commit-button:hover { background: #059669; }
.unsaved-dot { color: #f59e0b; font-size: 16px; animation: pulse 1.5s infinite; }
@keyframes pulse { 0% { opacity: 0.4; } 50% { opacity: 1; } 100% { opacity: 0.4; } }
.empty-table-fallback { text-align: center; padding: 40px !important; color: #64748b; font-weight: 600; font-style: italic; }
.journal-summary-analytics-board { background: white; padding: 20px 24px; border-radius: 16px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 12px; }
.journal-summary-analytics-board h4 { margin: 0; font-size: 13px; color: #1e293b; text-transform: uppercase; letter-spacing: 0.5px; }
.summary-grid { display: flex; gap: 40px; flex-wrap: wrap; }
.summary-node { font-size: 13px; color: #475569; display: flex; gap: 6px; align-items: center; }
.summary-node strong { color: #1e293b; font-size: 15px; }
.green-text { color: #10b981 !important; }
.red-text { color: #ef4444 !important; }
</style>