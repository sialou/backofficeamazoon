<script setup>
definePageMeta({ middleware: 'auth' })
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Dashboard</h1>

    <div class="grid grid-cols-4 gap-6">
      <div class="card">Projets</div>
      <div class="card">Actualités</div>
      <div class="card">Partenaires</div>
      <div class="card">Bénévoles</div>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 30px;
  border-radius: 16px;
  font-weight: bold;
}
</style>