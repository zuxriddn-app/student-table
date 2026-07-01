<template>
  <div class="classes-page">
    <h1>🏫 Classes</h1>

    <div class="grid">
      <div class="card" v-for="c in classes" :key="c.id">
        <h3>{{ c.name }}</h3>
        <p>👨‍🎓 Students: {{ c.students }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const classes = ref([])

onMounted(() => {
  classes.value = [
    { id: 1, name: '9-A', students: 28 },
    { id: 2, name: '9-B', students: 25 },
    { id: 3, name: '10-A', students: 30 },
    { id: 4, name: '11-A', students: 22 }
  ]
})
</script>

<style scoped>
.classes-page {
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
  border-radius: 12px;
}
</style>