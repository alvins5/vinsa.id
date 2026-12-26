<template>
    <div class="h-full">
    <div class="h-full p-6 flex flex-col items-center justify-center lg:flex-row gap-8 lg:gap-12 lg:items-center">
        <div class="lg:flex-4/6">
            <h1 class="text-6xl md:text-8xl leading-[1.15] font-[antonio] uppercase font-bold">
                {{ t.heading }}
            </h1>
            <p v-for="(paragraph, idx) in t.paragraphs" :key="idx" class="mt-6 text-xl lg:text-2xl text-justify">
                {{ paragraph }}
            </p>
        </div>
        <div class="lg:flex-2/6 flex justify-center lg:justify-end">
            <NuxtImg src="/alvin.webp"
                class="object-cover rounded-xl w-120 max-w-full lg:h-136 aspect-3/4 cursor-pointer lg:grayscale lg:hover:grayscale-0 transition-all duration-200" alt="Alvinsa Isnanda Putra"
                loading="eager" @click="openModal" />
        </div>

        <!-- Modal -->
        <ClientOnly>
            <Teleport to="body">
                <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
                    @click="closeModal">
                    <div class="relative max-w-6xl max-h-full">
                        <!-- Close button -->
                        <button
                            class="absolute top-4 right-4 z-20 w-8 h-8 bg-black hover:bg-black/80 text-white rounded-full transition duration-200 flex items-center justify-center cursor-pointer"
                            aria-label="Close modal" @click.stop="closeModal">
                            <Icon name="heroicons:x-mark" size="16" />
                        </button>

                    <!-- Modal image -->
                    <NuxtImg src="/alvin.webp" class="max-w-full max-h-[90vh] object-contain rounded-2xl"
                        alt="Alvinsa Isnanda Putra - Full size" @click.stop />
                    </div>
                </div>
            </Teleport>
        </ClientOnly>
    </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const { locale } = useLocale()
const t = computed(() => siteTranslations[locale.value].about)

useSeoMeta({
    title: () => t.value.seoTitle,
    description: () => t.value.seoDescription,
    ogTitle: () => t.value.ogTitle,
    ogDescription: () => t.value.ogDescription,
    ogImage: 'https://vinsa.id/og-image.png',
})

const isModalOpen = ref(false)

const openModal = () => {
    isModalOpen.value = true
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    isModalOpen.value = false
    // Restore body scroll
    document.body.style.overflow = ''
}

// Close modal on escape key
const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
        closeModal()
    }
}

onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
    // Ensure body scroll is restored
    document.body.style.overflow = ''
})
</script>