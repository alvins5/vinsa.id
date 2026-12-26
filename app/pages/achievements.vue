<template>
    <div class="min-h-full max-w-7xl mx-auto px-6 py-8 [@media(max-height:900px)]:py-4 [@media(max-height:900px)]:pb-10 flex flex-col justify-center">
        <PageHeader 
            :title="t.title" 
        />

        <div class="mb-6 [@media(max-height:900px)]:mb-2">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
                <ImageCard
                    v-for="achievement in t.items" 
                    :key="achievement.id"
                    :item="achievement"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { locale } = useLocale()
const t = computed(() => siteTranslations[locale.value].achievements)

useSeoMeta({
    title: () => t.value.seoTitle,
    description: () => t.value.seoDescription,
    ogTitle: () => t.value.ogTitle,
    ogDescription: () => t.value.ogDescription,
    ogImage: '/og-image.png',
})
</script>