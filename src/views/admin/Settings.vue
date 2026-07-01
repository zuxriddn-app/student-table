<template>
  <div class="settings-page">
    <h1>⚙️ Settings</h1>

    <div class="card">
      <label>School Name</label>
      <input v-model="schoolName" />
    </div>

    <div class="card">
      <label>Theme</label>
      <input v-model="theme" />
    </div>

    <button @click="save">Save</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const schoolName = ref(localStorage.getItem('school_name') || 'Kundalik School')
const theme = ref(localStorage.getItem('theme') || 'green')

const save = () => {
  localStorage.setItem('school_name', schoolName.value)
  localStorage.setItem('theme', theme.value)
  alert('Saved successfully!')
}
</script>

<style scoped>
.settings-page {
  padding: 20px;
  color: white;
}

.card {
  background: #0a241a;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 10px;
}

input {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
}
</style>