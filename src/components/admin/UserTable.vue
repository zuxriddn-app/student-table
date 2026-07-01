<template>
  <table class="user-table">
    <thead>
      <tr><th>ID</th><th>Ism</th><th>Bahosi</th></tr>
    </thead>
    <tbody>
      <tr v-for="user in users" :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.score }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps(['users']);
</script>

<style scoped>
.user-table { width: 100%; border-collapse: collapse; color: white; }
.user-table th, .user-table td { border: 1px solid #013220; padding: 10px; }
</style>