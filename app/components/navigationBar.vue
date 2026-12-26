<template>
	<header class="sticky top-0 z-10 lg:static lg:z-auto bg-white dark:bg-neutral-950 transition-colors duration-200">
		<div class="px-6 py-5 border-b border-black/30 dark:border-white/20 shrink-0">
			<div class="flex items-center justify-between w-full">
				<div class="flex items-center gap-4">
					<div class="p-1 rounded-lg items-center transition-transform duration-300">
						<side-bar />
					</div>
					<NuxtLink to="/" class="hidden lg:flex items-center">
						<span class="text-xl uppercase font-[Inter] font-black tracking-tighter">vinsa.id</span>
					</NuxtLink>
				</div>

				<!-- Mobile -->
				<NuxtLink to="/" class="flex lg:hidden items-center absolute left-1/2 transform -translate-x-1/2">
					<span class="text-xl uppercase font-[Inter] font-black tracking-tighter">vinsa.id</span>
				</NuxtLink>

				<div class="flex items-center gap-2 lg:gap-4">
					<div class="hidden lg:flex items-center gap-4">
						<NuxtLink v-for="item in navItems" :key="item.href" :to="item.href" :class="[
							'relative px-2 py-1 uppercase text-sm transition-all duration-200 rounded-md group',
							$route.path === item.href || ($route.path.startsWith(item.href) && item.href !== '/')
								? 'text-white bg-black dark:text-black dark:bg-white'
								: 'hover:text-white hover:bg-black dark:hover:text-black dark:hover:bg-white'
						]">
							<span class="relative z-10 font-bold">{{ item.title }}</span>
						</NuxtLink>
					</div>
					<LanguageToggle />
					<ThemeToggle />
				</div>
			</div>
		</div>
	</header>
</template>

<script setup lang="ts">
const { locale } = useLocale()

const navItems = computed(() => {
	const t = siteTranslations[locale.value].nav
	return [
		{ title: t.home, href: "/" },
		{ title: t.about, href: "/about" },
		{ title: t.achievements, href: "/achievements" },
		{ title: t.certificates, href: "/certificates" },
		{ title: t.contact, href: "/contact" },
	]
})
</script>
