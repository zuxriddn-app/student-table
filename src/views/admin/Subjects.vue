<template>
  <div class="subjects-page">
    <h1>📚 Subjects</h1>

    <div class="grid">
      <div class="card" v-for="s in subjects" :key="s">
        {{ s }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const subjects = ref([
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'IT'
])
</script>

<style scoped>
.subjects-page {
  padding: 20px;
  color: white;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.card {
  background: #0a241a;
  padding: 15px;
  border-radius: 10px;
  font-weight: bold;
}
</style>