<template>
  <div class="page-header mb-12 flex flex-col items-center">
    <h1 class="page-header-title text-6xl md:text-8xl leading-[1.2] font-[antonio] uppercase font-bold">
      {{ title }}
    </h1>
    <p v-if="description" class="text-2xl font-bold text-center mt-4">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
@media (max-height: 900px) {
  .page-header {
    margin-bottom: 1.5rem;
  }

  .page-header-title {
    font-size: 3.5rem;
    line-height: 1.05;
  }
}
</style>