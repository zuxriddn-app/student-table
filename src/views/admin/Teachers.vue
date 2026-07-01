<template>
  <div class="teachers-page">

    <h1>👩‍🏫 Teachers Management</h1>

    <!-- ADD TEACHER -->
    <div class="form-box">
      <input v-model="newTeacher.fullname" placeholder="O'qituvchi ismi" />
      <input v-model="newTeacher.subject" placeholder="Fan (masalan: Math)" />
      <button @click="addTeacher">➕ Qo‘shish</button>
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
          <th>Fan</th>
          <th>Amallar</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="teacher in filteredTeachers" :key="teacher.id">
          <td>{{ teacher.id }}</td>

          <td>
            <input v-if="teacher.editing"
                   v-model="teacher.fullname" />
            <span v-else>{{ teacher.fullname }}</span>
          </td>

          <td>
            <input v-if="teacher.editing"
                   v-model="teacher.subject" />
            <span v-else>{{ teacher.subject }}</span>
          </td>

          <td>
            <button v-if="!teacher.editing" @click="editTeacher(teacher)">✏️</button>
            <button v-else @click="saveTeacher(teacher)">💾</button>
            <button @click="deleteTeacher(teacher.id)">🗑</button>
          </td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const teachers = ref([])
const search = ref('')

const newTeacher = ref({
  fullname: '',
  subject: ''
})

onMounted(() => {
  teachers.value = JSON.parse(localStorage.getItem('global_teachers') || '[]')
})

const saveToStorage = () => {
  localStorage.setItem('global_teachers', JSON.stringify(teachers.value))
}

const addTeacher = () => {
  if (!newTeacher.value.fullname || !newTeacher.value.subject) return

  teachers.value.push({
    id: Date.now(),
    fullname: newTeacher.value.fullname,
    subject: newTeacher.value.subject,
    editing: false
  })

  newTeacher.value.fullname = ''
  newTeacher.value.subject = ''

  saveToStorage()
}

const editTeacher = (teacher) => {
  teacher.editing = true
}

const saveTeacher = (teacher) => {
  teacher.editing = false
  saveToStorage()
}

const deleteTeacher = (id) => {
  teachers.value = teachers.value.filter(t => t.id !== id)
  saveToStorage()
}

const filteredTeachers = computed(() => {
  return teachers.value.filter(t =>
    t.fullname.toLowerCase().includes(search.value.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<style scoped>
.teachers-page {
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