<template>
  <ClientOnly>
    <button
      type="button"
      class="inline-flex items-center justify-center cursor-pointer print:hidden px-2.5 py-1.5 rounded-md text-xs font-bold tracking-wide text-black/80 hover:text-black hover:bg-gray-100 dark:text-neutral-200 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors"
      :aria-label="ariaLabel"
      :title="ariaLabel"
      @click="toggleLocale"
    >
      {{ locale === 'en' ? 'EN' : 'ID' }}
    </button>
    <template #fallback>
      <button
        type="button"
        class="inline-flex items-center justify-center print:hidden px-2.5 py-1.5 rounded-md text-xs font-bold tracking-wide text-black/80 dark:text-neutral-200"
        aria-label="Switch language"
        disabled
      >
        ID
      </button>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
const { locale, initLocale, toggleLocale } = useLocale()

onMounted(() => {
  initLocale()
})

const ariaLabel = computed(() =>
  locale.value === 'en'
    ? 'Language: English (click to switch to Indonesian)'
    : 'Bahasa: Indonesia (klik untuk ganti ke English)',
)
</script>
