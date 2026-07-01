<template>
  <div class="admin-dashboard">

    <h1>🛡️ Admin Analytics Dashboard</h1>

    <!-- STATS CARDS -->
    <div class="stats-grid">

      <div class="card students">
        <h3>👨‍🎓 Students</h3>
        <p>{{ studentsCount }}</p>
      </div>

      <div class="card teachers">
        <h3>👩‍🏫 Teachers</h3>
        <p>{{ teachersCount }}</p>
      </div>

      <div class="card subjects">
        <h3>📚 Subjects</h3>
        <p>{{ subjectsCount }}</p>
      </div>

      <div class="card classes">
        <h3>🏫 Classes</h3>
        <p>{{ classesCount }}</p>
      </div>

    </div>

    <!-- CHART -->
    <div class="chart-box">
      <canvas ref="chartRef"></canvas>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import Chart from 'chart.js/auto'

const chartRef = ref(null)

const studentsCount = ref(0)
const teachersCount = ref(0)
const subjectsCount = ref(6)
const classesCount = ref(4)

let chartInstance = null

onMounted(async () => {

  // 📦 DATA FROM LOCALSTORAGE
  const students = JSON.parse(localStorage.getItem('global_students') || '[]')
  const teachers = JSON.parse(localStorage.getItem('global_teachers') || '[]')

  studentsCount.value = students.length
  teachersCount.value = teachers.length

  await nextTick()

  // ❌ old chart yo‘q qilinadi (bug fix)
  if (chartInstance) {
    chartInstance.destroy()
  }

  // 📊 NEW CHART
  chartInstance = new Chart(chartRef.value.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Students', 'Teachers', 'Subjects', 'Classes'],
      datasets: [{
        label: 'System Overview',
        data: [
          studentsCount.value,
          teachersCount.value,
          subjectsCount.value,
          classesCount.value
        ],
        backgroundColor: [
          '#10b981',
          '#3b82f6',
          '#f59e0b',
          '#ef4444'
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  })

})
</script>

<style scoped>
.admin-dashboard {
  padding: 30px;
  color: white;
}

/* GRID */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 20px 0;
}

/* CARDS */
.card {
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  font-weight: bold;
}

.card p {
  font-size: 28px;
  margin-top: 10px;
  color: #10b981;
}

.students { background: #064e3b; }
.teachers { background: #1e3a8a; }
.subjects { background: #92400e; }
.classes { background: #7f1d1d; }

/* CHART */
.chart-box {
  margin-top: 40px;
  background: #0a241a;
  padding: 20px;
  border-radius: 12px;
  height: 350px;
}
</style>