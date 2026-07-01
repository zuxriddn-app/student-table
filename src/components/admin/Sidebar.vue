<template>
  <aside class="admin-sidebar">
    <h2>🛡️ ADMIN PANEL</h2>

    <nav>
      <router-link to="/admin">Dashboard</router-link>
      <router-link to="/admin/students">Students</router-link>
      <router-link to="/admin/teachers">Teachers</router-link>
      <router-link to="/admin/subjects">Subjects</router-link>
      <router-link to="/admin/classes">Classes</router-link>
      <router-link to="/admin/journal">Journal</router-link>
      <router-link to="/admin/settings">Settings</router-link>
    </nav>
  </aside>
</template>

<script setup>
// hozircha kerak emas, keyin expand qilamiz
</script>

<style scoped>
.admin-sidebar {
  width: 220px;
  height: 100vh;
  background: #0a241a;
  color: white;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

a {
  color: #a7f3d0;
  text-decoration: none;
  padding: 8px;
  border-radius: 6px;
}

a.router-link-exact-active {
  background: #10b981;
  color: #05140d;
}
</style>