<template>
  <div class="journal-page">
    <h1>📚 Admin Journal</h1>

    <table>
      <thead>
        <tr>
          <th>Student</th>
          <th>Subject</th>
          <th>Grade</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in journal" :key="index">
          <td>{{ item.student }}</td>
          <td>{{ item.subject }}</td>
          <td>{{ item.grade }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const journal = ref([])

onMounted(() => {
  journal.value = [
    { student: 'Ali', subject: 'Math', grade: 5 },
    { student: 'Vali', subject: 'Physics', grade: 4 },
    { student: 'Madina', subject: 'English', grade: 5 }
  ]
})
</script>

<style scoped>
.journal-page {
  padding: 20px;
  color: white;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  background: #0a241a;
  border-radius: 10px;
  overflow: hidden;
}

th, td {
  padding: 12px;
  border-bottom: 1px solid #1f3b2c;
  text-align: left;
  color: #d1fae5;
}

th {
  background: #064e3b;
}
</style>