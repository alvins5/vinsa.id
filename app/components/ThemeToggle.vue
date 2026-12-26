<template>
  <ClientOnly>
    <button
      type="button"
      class="inline-flex items-center justify-center cursor-pointer print:hidden p-2 rounded-md text-black/70 hover:text-black hover:bg-gray-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors"
      :aria-label="ariaLabel"
      :title="ariaLabel"
      @click="cycleTheme"
    >
      <Icon :name="iconName" class="text-lg" />
    </button>
    <template #fallback>
      <button
        type="button"
        class="inline-flex items-center justify-center print:hidden p-2 rounded-md text-black/70 dark:text-neutral-300"
        aria-label="Toggle color theme"
        disabled
      >
        <Icon name="heroicons:computer-desktop" class="text-lg opacity-50" />
      </button>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
const { theme, initTheme, cycleTheme } = useTheme()

onMounted(() => {
  initTheme()
})

const iconName = computed(() => {
  if (theme.value === 'dark') return 'heroicons:moon'
  if (theme.value === 'light') return 'heroicons:sun'
  return 'heroicons:computer-desktop'
})

const ariaLabel = computed(() => {
  if (theme.value === 'dark') return 'Theme: Dark (click to switch to System)'
  if (theme.value === 'light') return 'Theme: Light (click to switch to Dark)'
  return 'Theme: System (click to switch to Light)'
})
</script>
