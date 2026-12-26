<template>
    <div class="p-6 [@media(max-height:900px)]:py-3 [@media(max-height:900px)]:pb-12">
        <PageHeader :title="t.title" description="" />

        <div class="mb-16 [@media(max-height:900px)]:mb-4">
            <div class="flex flex-wrap justify-center gap-6">
                <ImageCard v-for="certificate in t.items" :key="certificate.id" :item="certificate" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { locale } = useLocale()
const t = computed(() => siteTranslations[locale.value].certificates)

useSeoMeta({
    title: () => t.value.seoTitle,
    description: () => t.value.seoDescription,
    ogTitle: () => t.value.ogTitle,
    ogDescription: () => t.value.ogDescription,
    ogImage: '/og-image.png',
})
</script>