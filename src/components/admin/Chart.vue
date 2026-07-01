<template>
  <div class="chart-container">
    <canvas ref="chartRef"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Chart from 'chart.js/auto';

const chartRef = ref(null);
onMounted(() => {
  new Chart(chartRef.value, {
    type: 'bar',
    data: { labels: ['A', 'B'], datasets: [{ label: 'Ballar', data: [10, 20], backgroundColor: '#2e7d32' }] }
  });
});
</script>