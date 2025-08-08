<template>
  <main class="p-6">
    <h1 class="text-2xl font-bold mb-4">Dashboard</h1>
    <section class="grid gap-4 md:grid-cols-3">
      <div class="p-4 border rounded">
        <h2 class="font-semibold">Total Mascotas</h2>
        <p class="text-xl">{{ totalMascotas }}</p>
      </div>
      <div class="p-4 border rounded">
        <h2 class="font-semibold">Ventas Hoy</h2>
        <p class="text-xl">{{ ventasHoy }}</p>
      </div>
      <div class="p-4 border rounded">
        <h2 class="font-semibold">Citas Pendientes</h2>
        <p class="text-xl">{{ citasPendientes }}</p>
      </div>
    </section>
  </main>
</template>

<script setup>
defineProps({
  totalMascotas: { type: Number, default: 0 },
  ventasHoy: { type: Number, default: 0 },
  citasPendientes: { type: Number, default: 0 },
})
</script>