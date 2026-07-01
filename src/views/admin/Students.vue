<template>
  <div class="students-page">

    <h1>👨‍🎓 Students Management</h1>

    <!-- ADD STUDENT -->
    <div class="form-box">
      <input v-model="newStudent.fullname" placeholder="Ism familiya" />
      <button @click="addStudent">➕ Qo‘shish</button>
    </div>

    <!-- SEARCH -->
    <div class="search-box">
      <input v-model="search" placeholder="Qidirish..." />
    </div>

    <!-- TABLE -->
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Ism Familiya</th>
          <th>Amallar</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="student in filteredStudents" :key="student.id">
          <td>{{ student.id }}</td>
          <td>
            <input v-if="student.editing"
                   v-model="student.fullname" />
            <span v-else>{{ student.fullname }}</span>
          </td>

          <td>
            <button v-if="!student.editing" @click="editStudent(student)">✏️</button>
            <button v-else @click="saveStudent(student)">💾</button>
            <button @click="deleteStudent(student.id)">🗑</button>
          </td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const students = ref([])
const search = ref('')

const newStudent = ref({
  fullname: ''
})

onMounted(() => {
  students.value = JSON.parse(localStorage.getItem('global_students') || '[]')
})

const saveToStorage = () => {
  localStorage.setItem('global_students', JSON.stringify(students.value))
}

const addStudent = () => {
  if (!newStudent.value.fullname) return

  students.value.push({
    id: Date.now(),
    fullname: newStudent.value.fullname,
    editing: false
  })

  newStudent.value.fullname = ''
  saveToStorage()
}

const editStudent = (student) => {
  student.editing = true
}

const saveStudent = (student) => {
  student.editing = false
  saveToStorage()
}

const deleteStudent = (id) => {
  students.value = students.value.filter(s => s.id !== id)
  saveToStorage()
}

const filteredStudents = computed(() => {
  return students.value.filter(s =>
    s.fullname.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<style scoped>
.students-page {
  padding: 30px;
  color: white;
}

.form-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  padding: 10px;
  border-radius: 8px;
  border: none;
}

button {
  padding: 10px 15px;
  background: #10b981;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
}

table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
}

th, td {
  padding: 12px;
  border-bottom: 1px solid #1f2937;
}

td input {
  width: 100%;
}
</style>