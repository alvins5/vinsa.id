<template>
    <div class="p-6">
        <PageHeader :title="t.title"
            :description="t.description" />

        <p class="mt-6 text-xl lg:text-2xl text-justify">{{ t.prefix }}
            <a href="https://miukyo.my.id" target="_blank" rel="noopener noreferrer" class="group"
                :aria-label="t.linkLabel">
                <span class="relative">
                    {{ t.linkLabel }}
                    <span
                        class="absolute left-0 bottom-0 h-full w-full max-w-0 backdrop-invert transition-all group-hover:max-w-full" />
                </span>
            </a>.
        </p>
    </div>
</template>

<script setup lang="ts">
const { locale } = useLocale()
const t = computed(() => siteTranslations[locale.value].credits)

useSeoMeta({
    title: () => t.value.seoTitle,
    description: () => t.value.seoDescription,
    ogTitle: () => t.value.ogTitle,
    ogDescription: () => t.value.ogDescription,
    ogImage: 'https://vinsa.id/og-image.png',
})
</script>