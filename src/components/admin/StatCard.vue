<template>
  <div class="stat-card">
    <h3>{{ title }}</h3>
    <p>{{ value }}</p>
  </div>
</template>

<script setup>
defineProps(['title', 'value']);
</script>

<style scoped>
.stat-card { background: #02503a; color: white; padding: 1.5rem; border-radius: 8px; }
</style>