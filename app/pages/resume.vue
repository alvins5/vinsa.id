<template>
    <div class="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-neutral-100 transition-colors duration-200 print:bg-white print:text-black">
    <div class="max-w-3xl w-11/12 mx-auto transition-opacity duration-200"
        :class="{ 'opacity-0': !isReady, 'opacity-100': isReady }">
        <main class="py-4 print:text-black">
            <!-- Top Navigation -->
            <div class="mb-2 print:hidden">
                <NuxtLink
                    to="/"
                    :aria-label="currentLang === 'en' ? 'Back to portfolio home' : 'Kembali ke beranda portofolio'"
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-black dark:text-neutral-300 dark:hover:text-white bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 px-3 py-1.5 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-white print:hidden"
                >
                    <Icon name="heroicons:arrow-left" class="text-base" aria-hidden="true" />
                    <span>{{ currentLang === 'en' ? 'Back to Home' : 'Kembali ke Beranda' }}</span>
                </NuxtLink>
            </div>

            <!-- Header Section -->
            <section class="resume-header w-full mt-4 mb-4">
                <h1 class="text-center text-3xl font-bold text-black dark:text-white">
                    {{ t.personalInfo.name }}
                </h1>
                <h2 class="text-center text-lg text-gray-700 dark:text-neutral-300 mt-1">
                    {{ t.personalInfo.title }}
                </h2>
                <p class="text-center text-sm text-gray-600 dark:text-neutral-400 mt-1">
                    {{ t.personalInfo.location }}
                </p>
                <div class="flex items-center justify-center flex-wrap gap-5 mt-3">
                    <a v-for="contact in contactInfo" :key="contact.title" :href="contact.link"
                        :target="contact.title !== 'Email' ? '_blank' : undefined"
                        :rel="contact.title !== 'Email' ? 'noopener noreferrer' : undefined"
                        class="underline hover:opacity-75 text-black dark:text-neutral-100 font-semibold print:text-black">
                        {{ contact.title }}
                    </a>
                </div>
            </section>

            <div class="space-y-8">
                <!-- About Me -->
                <section>
                    <div class="section-header flex items-center justify-between mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200">
                        <h3 class="text-xl font-bold text-black dark:text-white">{{ t.sections.aboutMe }}</h3>
                        <div class="flex items-center gap-2 print:hidden">
                            <ThemeToggle />
                            <button
                                class="inline-flex items-center justify-center cursor-pointer print:hidden px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
                                aria-label="Toggle resume language"
                                @click="toggleLanguage">
                                <span class="text-sm font-medium text-black dark:text-neutral-100">{{ currentLang === 'en' ? 'ID' : 'EN'
                                }}</span>
                            </button>
                            <button
                                class="inline-flex items-center justify-center cursor-pointer print:hidden px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
                                aria-label="Print resume"
                                @click="printResume">
                                <Icon name="heroicons:printer" class="text-black dark:text-neutral-100 text-lg" />
                            </button>
                        </div>
                    </div>
                    <div>
                        <p v-for="(paragraph, idx) in t.aboutMe" :key="idx" class="text-gray-800 dark:text-neutral-200 mb-2">{{
                            paragraph }}</p>
                    </div>
                </section>

                <!-- Soft Skills -->
                <section>
                    <h3 class="section-header mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200 text-xl font-bold text-black dark:text-white">
                        {{ t.sections.softSkills }}
                    </h3>
                    <ul class="list-disc list-inside [&>li]:my-1">
                        <li v-for="ability in t.keyAbilities" :key="ability" class="text-gray-800 dark:text-neutral-200">
                            {{ ability }}
                        </li>
                    </ul>
                </section>

                <!-- Technical Skills -->
                <section>
                    <h3 class="section-header mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200 text-xl font-bold text-black dark:text-white">
                        {{ t.sections.technicalSkills }}
                    </h3>
                    <ul class="list-disc list-inside [&>li]:my-1">
                        <li v-for="skill in t.skills" :key="skill" class="text-gray-800 dark:text-neutral-200">
                            {{ skill }}
                        </li>
                    </ul>
                </section>

                <!-- Education -->
                <section>
                    <h3 class="section-header mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200 text-xl font-bold text-black dark:text-white">
                        {{ t.sections.education }}
                    </h3>
                    <div v-for="edu in t.education" :key="edu.institution" class="resume-item mb-4">
                        <div class="flex items-start justify-between mb-2.5">
                            <h4 class="max-w-md font-semibold text-black dark:text-white">{{ edu.institution }}</h4>
                            <p class="text-sm font-semibold text-gray-700 dark:text-neutral-300 shrink-0 whitespace-nowrap ml-4">{{ edu.period }}</p>
                        </div>
                        <p v-if="edu.degree" class="text-gray-800 dark:text-neutral-200 mb-1">{{ edu.degree }}</p>
                        <p v-if="edu.gpa" class="text-gray-700 dark:text-neutral-300 text-sm mb-1">{{ edu.gpa }}</p>
                        <p v-if="edu.relevantCoursework" class="text-gray-700 dark:text-neutral-300 text-sm mb-2">
                            <strong>Relevant Coursework: </strong>
                            {{ edu.relevantCoursework }}
                        </p>
                        <p v-if="edu.grade" class="text-gray-700 dark:text-neutral-300 text-sm mb-2">{{ edu.grade }}</p>
                        <ul v-if="edu.achievements" class="list-disc list-inside [&>li]:my-1">
                            <li v-for="achievement in edu.achievements" :key="achievement" class="text-gray-800 dark:text-neutral-200">
                                {{ achievement }}
                            </li>
                        </ul>
                    </div>
                </section>

                <!-- Experience -->
                <section>
                    <h3 class="section-header mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200 text-xl font-bold text-black dark:text-white">
                        {{ t.sections.experience }}
                    </h3>
                    <div v-for="exp in t.experience" :key="exp.company" class="resume-item mb-4">
                        <div class="flex items-start justify-between mb-2.5">
                            <div>
                                <h4 class="font-semibold text-black dark:text-white">{{ exp.company }}</h4>
                                <h6 class="text-gray-700 dark:text-neutral-300">{{ exp.position }}</h6>
                            </div>
                            <p class="text-sm font-semibold text-gray-700 dark:text-neutral-300 shrink-0 whitespace-nowrap ml-4">{{ exp.period }}</p>
                        </div>
                        <ul class="list-disc list-inside [&>li]:my-1">
                            <li v-for="responsibility in exp.responsibilities" :key="responsibility"
                                class="text-gray-800 dark:text-neutral-200">
                                {{ responsibility }}
                            </li>
                        </ul>
                    </div>
                </section>

                <!-- Projects -->
                <section>
                    <h3 class="section-header mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200 text-xl font-bold text-black dark:text-white">
                        {{ t.sections.projects }}
                    </h3>
                    <div v-for="project in t.projects" :key="project.name" class="resume-item mb-6">
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <h4 class="font-semibold text-black dark:text-white">
                                    <a v-if="project.link" :href="project.link" target="_blank" class="hover:underline">
                                        {{ project.name }}
                                    </a>
                                    <span v-else>
                                        {{ project.name }}
                                    </span>
                                </h4>
                                <p class="text-sm text-gray-600 dark:text-neutral-400">{{ project.technology }}</p>
                            </div>
                            <p v-if="project.period" class="text-sm font-semibold text-gray-700 dark:text-neutral-300 shrink-0 whitespace-nowrap ml-4">{{ project.period }}</p>
                        </div>
                        <p class="text-gray-800 dark:text-neutral-200">{{ project.description }}</p>
                    </div>
                </section>

                <!-- Licenses & certifications -->
                <section>
                    <h3 class="section-header mb-4 pb-2.5 border-b-2 border-black dark:border-neutral-200 text-xl font-bold text-black dark:text-white">
                        {{ t.sections.certifications }}
                    </h3>
                    <div v-for="cert in t.certifications" :key="cert.name" class="resume-item mb-4">
                        <div class="flex items-start justify-between gap-4 mb-1">
                            <h4 class="font-semibold text-black dark:text-white">
                                <a :href="cert.link" target="_blank" class="print:underline hover:underline">
                                    {{ cert.name }}
                                </a>
                            </h4>
                            <p class="text-sm font-semibold text-gray-700 dark:text-neutral-300 shrink-0 whitespace-nowrap">{{ cert.date }}</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-x-2 text-sm text-gray-700 dark:text-neutral-300">
                            <span>{{ cert.issuer }}</span>
                            <span v-if="cert.credentialId" class="text-gray-400 dark:text-neutral-500">•</span>
                            <span v-if="cert.credentialId" class="text-gray-600 dark:text-neutral-400 text-xs">Credential ID: {{ cert.credentialId }}</span>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    </div>
    </div>
</template>

<style scoped>
@media print {
    @page {
        size: A4 portrait !important;
        margin: 0.4in 0.5in !important;

        @top-left {
            content: none;
        }

        @top-center {
            content: none;
        }

        @top-right {
            content: none;
        }

        @bottom-left {
            content: none;
        }

        @bottom-center {
            content: none;
        }

        @bottom-right {
            content: none;
        }
    }

    * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }

    body {
        background-color: #ffffff !important;
        color: #000000 !important;
        font-size: 10.5pt !important;
        line-height: 1.25 !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }

    h1,
    h2,
    h3,
    h4,
    h6,
    a {
        color: #000000 !important;
    }

    .section-header {
        border-color: #000000 !important;
    }

    .print\:hidden {
        display: none !important;
    }

    .print\:text-black {
        color: black !important;
    }

    .print\:underline {
        text-decoration: underline !important;
    }

    /* Ensure proper page breaks */
    section {
        margin-bottom: 1.25rem !important;
    }

    .resume-header,
    .resume-item {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    /* Prevent orphaned lines */
    h1,
    h2,
    h3,
    h4,
    .section-header {
        break-after: avoid;
        page-break-after: avoid;
    }

    /* Adjust spacing for print */
    .space-y-4>*+* {
        margin-top: 0.5rem !important;
    }

    /* Smaller headings */
    h1 {
        font-size: 20pt !important;
        margin-bottom: 0.3rem !important;
    }

    h2 {
        font-size: 12pt !important;
        margin-top: 0.2rem !important;
    }

    h3 {
        font-size: 13pt !important;
    }

    .section-header {
        margin-bottom: 0.5rem !important;
        padding-bottom: 0.25rem !important;
    }

    .section-header h3 {
        margin: 0 !important;
        padding: 0 !important;
    }

    h4 {
        font-size: 11pt !important;
    }

    h6 {
        font-size: 10.5pt !important;
    }

    /* Reduce list spacing */
    ul {
        margin-top: 0.25rem !important;
        margin-bottom: 0.25rem !important;
    }

    li {
        margin-top: 0.2rem !important;
        margin-bottom: 0.2rem !important;
        font-size: 10.5pt !important;
    }

    /* Reduce paragraph spacing */
    p {
        margin-bottom: 0.3rem !important;
        font-size: 10.5pt !important;
    }

    /* Compact project and experience items */
    .mb-6 {
        margin-bottom: 0.75rem !important;
    }

    .mb-4 {
        margin-bottom: 0.5rem !important;
    }

    .mb-2 {
        margin-bottom: 0.25rem !important;
    }

    .mt-4 {
        margin-top: 0.5rem !important;
    }

    .mt-3 {
        margin-top: 0.4rem !important;
    }

    /* Contact links and list items */
    a {
        font-size: 10.5pt !important;
    }

    /* Small text elements */
    .text-sm {
        font-size: 9.5pt !important;
    }

    .text-xs {
        font-size: 8.5pt !important;
    }

    /* Ensure text is readable */
    .text-gray-800 {
        color: #1f2937 !important;
        font-size: 10.5pt !important;
    }

    .text-gray-700 {
        color: #374151 !important;
    }

    .text-gray-600 {
        color: #4b5563 !important;
    }

    /* Force A4 width */
    .max-w-3xl {
        max-width: 7.5in !important;
        width: 7.5in !important;
    }
}

/* Regular styles */
@media screen {
    .max-w-3xl {
        max-width: 48rem;
    }
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted, type Ref, type ComputedRef } from 'vue'

interface PersonalInfo {
    name: string
    title: string
    location: string
}

interface Sections {
    aboutMe: string
    softSkills: string
    technicalSkills: string
    projects: string
    education: string
    experience: string
    certifications: string
    contact: string
}

interface Project {
    name: string
    technology: string
    period?: string
    description: string
    link?: string
}

interface Education {
    institution: string
    period: string
    degree?: string
    gpa?: string
    relevantCoursework?: string
    grade?: string
    achievements?: string[]
}

interface Experience {
    company: string
    position: string
    period: string
    responsibilities: string[]
}

interface Certification {
    name: string
    issuer: string
    date: string
    credentialId?: string
    link: string
}

interface Translation {
    personalInfo: PersonalInfo
    sections: Sections
    aboutMe: string[]
    skills: string[]
    projects: Project[]
    keyAbilities: string[]
    education: Education[]
    experience: Experience[]
    certifications: Certification[]
}

interface Translations {
    en: Translation
    id: Translation
}

interface ContactInfo {
    title: string
    link: string
    displayText?: string
}

type Language = 'en' | 'id'

definePageMeta({
    layout: 'blank',
})

useHead({
    titleTemplate: '%s',
})

useSeoMeta({
    title: 'Resume - Alvinsa Isnanda Putra',
    description: 'Professional resume of Alvinsa Isnanda Putra',
    ogTitle: 'Resume - Alvinsa Isnanda Putra',
    ogDescription: 'Professional resume of Alvinsa Isnanda Putra',
})

const route = useRoute()

// Initialize language immediately from query or localStorage
const getInitialLang = (): Language => {
    if (process.client) {
        // Check query parameter first
        const queryLang = route.query.lang
        if (queryLang && (queryLang === 'en' || queryLang === 'id')) {
            localStorage.setItem('resume-language', queryLang as Language)
            return queryLang as Language
        }
        // Fall back to localStorage
        const savedLang = localStorage.getItem('resume-language')
        if (savedLang && (savedLang === 'en' || savedLang === 'id')) {
            return savedLang as Language
        }
    }
    return 'id'
}

const currentLang: Ref<Language> = ref(getInitialLang())
const isReady: Ref<boolean> = ref(false)

onMounted(() => {
    // Small delay to ensure proper initialization
    setTimeout(() => {
        isReady.value = true
    }, 0)
})

const toggleLanguage = (): void => {
    currentLang.value = currentLang.value === 'en' ? 'id' : 'en'
    localStorage.setItem('resume-language', currentLang.value)
}

const translations: Translations = {
    en: {
        personalInfo: {
            name: 'Alvinsa Isnanda Putra',
            title: 'DevSecOps, Infrastructure & Network Engineer',
            location: 'Sleman, Yogyakarta, Indonesia',
        },
        sections: {
            aboutMe: 'About Me',
            softSkills: 'Soft Skills',
            technicalSkills: 'Technical Skills',
            projects: 'Projects',
            education: 'Education',
            experience: 'Experience',
            certifications: 'Licenses & Certifications',
            contact: 'Contact',
        },
        aboutMe: [
            "I am Alvinsa Isnanda Putra, an Information Systems, Networking, and Applications student at SMKN 2 Depok Sleman based in Sleman, Yogyakarta, focusing on DevSecOps, Infrastructure, and Network Engineering.",
            "I hold MikroTik Certified Network Associate (MTCNA) and MikroTik Certified Traffic Control Engineer (MTCTCE) certifications, and have won competitions in cloud computing, MikroTik networking, and IT network system administration (LKS & OJM).",
        ],
        skills: [
            'Networking & Routing - MikroTik RouterOS (routing, firewall, hotspot, traffic control, VLAN, DHCP troubleshooting)',
            'Linux & Virtualization - Linux server administration, Proxmox VE (VM & LXC)',
            'Infrastructure as Code & Automation - Terraform, Ansible',
            'CI/CD & Containerization - GitLab CI/CD, GitHub Actions, Docker',
            'Monitoring & Web Stack - Prometheus, Grafana, Nginx Proxy, Laravel, Vue.js',
            'Security & Hardening - Reconnaissance, vulnerability scanning (SAST/DAST), web server hardening',
        ],
        projects: [
            {
                name: 'Classroom Virtualization Lab (Infrastructure Project)',
                technology: 'Proxmox VE, MikroTik CHR, Nginx Proxy, Prometheus, Grafana, Terraform, Ansible',
                period: 'Januari 2025 - Januari 2027',
                description: 'Lead Architect Designed and deployed a classroom virtualization lab using Proxmox VE and MikroTik, running 36 LXC and VM instances provisioned with Terraform and automated with Ansible.'
            },
            {
                name: 'Network Infrastructure SMKN 2 Depok Sleman',
                technology: 'MikroTik RouterOS, Cambium, Ruijie, Firewall, Linux Server, Virtualization, Fiber Optics, VPN, Monitoring Tools',
                period: 'April 2024 - Mei 2027',
                description: 'Monitored, troubleshot, and maintained school network infrastructure to ensure reliable daily campus connectivity.'
            },
            {
                name: 'E-Commerce Web App (Laravel & Vue)',
                technology: 'Laravel, Vue.js, TypeScript, Tailwind CSS, Pinia, Axios, Xendit Webhook',
                period: 'January 2026 - May 2026',
                description: 'Built a full-stack e-commerce web app with a Laravel RESTful API (7-table relational schema, Form Request validation, Xendit webhook updating orders from pending to paid) and a responsive Vue.js + TypeScript + Tailwind CSS frontend (composables, Vue Router auth guards, Axios + import.meta.env, Pinia Bearer token management), verified through end-to-end UAT/QA.'
            },
            {
                name: 'Smart Hydroponic System (IoT & Wick Method)',
                technology: 'MQTT, MIT App Inventor, Water Level Sensor, DHT Sensor, Water Pump, Relay, Wick Method',
                period: 'September 2024 - April 2026',
                description: 'Developed a wick-based smart hydroponic system as a PKK subject learning media, integrating water level and DHT sensors, water pump, and relay over MQTT with an MIT App Inventor mobile app for real-time monitoring and remote pump control.'
            }
        ],
        keyAbilities: [
            'Continuous skill development',
            'Time management and prioritization',
            'Rapid adaptation to new technologies',
            'Systematic problem-solving',
            'Adaptive to technological trends',
        ],
        education: [
            {
                institution: 'SMK Negeri 2 Depok Sleman',
                period: '2023 - 2027',
                degree: 'Information Systems, Networking, and Applications',
                achievements: [
                    '3rd Place, DIY Provincial LKS Cloud Computing 2025',
                    '3rd Place, MikroTik Network Olympiad 2025',
                    '3rd Place, DIY Provincial LKS IT Network System Administration (ITNSA) 2026',
                ]
            },
        ],
        experience: [
            {
                company: 'PT Gamatechno Indonesia',
                position: 'DevSecOps Intern',
                period: 'July 2026 - Present',
                responsibilities: [
                    'Built CI/CD pipelines for cross-server Git synchronization, automated deployments to dev environments (web applications and ERP systems), team failure alerts, and initiated SAST/DAST security scanning.',
                    'Provisioned, configured, and maintained dev/production servers (web server, PHP runtime, and database) and executed server migrations across cloud environments and data centers.',
                    'Conducted reconnaissance and web/network vulnerability scanning, prepared OWASP Top 10 (Vulnerable and Outdated Components) mitigation recommendations, tuned web servers, investigated malware, and patched critical vulnerabilities.',
                    'Administered and troubleshot the mail server (branding customization, LDAP authentication testing to virtualization servers, and internal IP firewall restrictions) and fixed log visualizations in the monitoring system.'
                ]
            },
            {
                company: 'SMK Negeri 2 Depok Sleman',
                position: 'Network Operations Center (Volunteer)',
                period: 'April 2025 - Present',
                responsibilities: [
                    'Monitored and maintained campus network infrastructure to sustain stable day-to-day connectivity.',
                    'Troubleshot connectivity bottlenecks and network performance degradation across school segments.',
                    'Configured and tuned MikroTik network devices (routing, firewall, and traffic control) to support campus operations.',
                    'Documented network configurations and maintenance procedures to standardize team troubleshooting.'
                ]
            },
            {
                company: 'PT Solusi Karya Technology Indonesia (SKTECH)',
                position: 'Infrastructure / DevOps Engineer (Part-time)',
                period: 'April 2025 - Present',
                responsibilities: [
                    'Deployed web applications via GitLab CI/CD pipelines, conducted load testing with k6, and executed cloud-to-on-premise infrastructure migrations.',
                    'Prepared and configured on-premise Proxmox VE nodes along with provisioning Linux VMs inside them as automated deployment targets via GitLab CI/CD.',
                    'Troubleshot on-premise network issues involving DHCP IP shifts across subnets (identifying 3 active DHCP servers in the same broadcast domain/segment), including rogue DHCP isolation, VLAN segmentation, and IP lease stability verification.'
                ]
            }
        ],
        certifications: [
            {
                name: 'MikroTik Certified Network Associate (MTCNA)',
                issuer: 'MikroTik',
                date: '24 October 2025',
                credentialId: '2510NA7423',
                link: "https://ik.imagekit.io/vinsa/MTCNA.png?updatedAt=1771693666582"
            },
            {
                name: 'MikroTik Certified Traffic Control Engineer (MTCTCE)',
                issuer: 'MikroTik',
                date: '24 October 2025',
                credentialId: '2510TCE7494',
                link: "https://ik.imagekit.io/vinsa/MTCTCE.png?updatedAt=1771693849461"
            },
        ],
    },
    id: {
        personalInfo: {
            name: 'Alvinsa Isnanda Putra',
            title: 'DevSecOps, Infrastructure & Network Engineer',
            location: 'Sleman, Yogyakarta, Indonesia',
        },
        sections: {
            aboutMe: 'Tentang Saya',
            softSkills: 'Keterampilan',
            technicalSkills: 'Keterampilan Teknis',
            projects: 'Proyek',
            education: 'Pendidikan',
            experience: 'Pengalaman',
            certifications: 'Lisensi & Sertifikasi',
            contact: 'Kontak',
        },
        aboutMe: [
            "Saya Alvinsa Isnanda Putra, siswa program studi Sistem Informasi Jaringan dan Aplikasi di SMKN 2 Depok Sleman yang berbasis di Sleman, Yogyakarta, dengan fokus pada DevSecOps, Infrastructure, dan Network Engineering.",
            "Saya telah memperoleh sertifikasi MikroTik Certified Network Associate (MTCNA) dan MikroTik Certified Traffic Control Engineer (MTCTCE), serta meraih prestasi pada kompetisi cloud computing, jaringan MikroTik, dan IT network system administration (LKS & OJM).",
        ],
        skills: [
            'Jaringan & Routing - MikroTik RouterOS (routing, firewall, hotspot, traffic control, VLAN, troubleshooting DHCP)',
            'Linux & Virtualisasi - Administrasi server Linux, Proxmox VE (VM & LXC)',
            'Infrastructure as Code & Otomasi - Terraform, Ansible',
            'CI/CD & Kontainerisasi - GitLab CI/CD, GitHub Actions, Docker',
            'Monitoring & Web Stack - Prometheus, Grafana, Nginx Proxy, Laravel, Vue.js',
            'Keamanan & Hardening - Reconnaissance, vulnerability scanning (SAST/DAST), hardening web server',
        ],
        projects: [
            {
                name: 'Lab Virtualisasi Kelas (Proyek Infrastruktur)',
                technology: 'Proxmox VE, MikroTik CHR, Nginx Proxy, Prometheus, Grafana, Terraform, Ansible',
                period: 'Januari 2025 - Januari 2027',
                description: 'Lead Architect Merancang dan men-deploy lab virtualisasi kelas dengan Proxmox VE dan MikroTik, menjalankan 36 instance LXC dan VM menggunakan provisioning Terraform, serta melakukan otomasi menggunakan Ansible.'
            },
            {
                name: 'Infrastruktur Jaringan SMKN 2 Depok Sleman',
                technology: 'MikroTik RouterOS, Cambium, Ruijie, Firewall, Linux Server, Virtualisasi, Fiber Optik, VPN, Alat Monitoring',
                period: 'April 2024 - Mei 2027',
                description: 'Melakukan monitoring, troubleshooting, dan pemeliharaan infrastruktur jaringan sekolah untuk menjaga keandalan konektivitas harian.'
            },
            {
                name: 'Web App E-Commerce (Laravel & Vue)',
                technology: 'Laravel, Vue.js, TypeScript, Tailwind CSS, Pinia, Axios, Xendit Webhook',
                period: 'Januari 2026 - Mei 2026',
                description: 'Membangun aplikasi web e-commerce full-stack dengan RESTful API Laravel (skema relasional 7 tabel, validasi input Form Request, webhook Xendit untuk pembaruan status pesanan pending ke paid) dan frontend responsif Vue.js + TypeScript + Tailwind CSS (composables, route guard Vue Router, Axios + import.meta.env, pengelolaan Bearer token Pinia), terverifikasi melalui UAT dan QA end-to-end.'
            },
            {
                name: 'Sistem Hidroponik Pintar (IoT & Metode Wick)',
                technology: 'MQTT, MIT App Inventor, Sensor Ketinggian Air, DHT, Pompa, Relay, Metode Wick',
                period: 'September 2024 - April 2026',
                description: 'Mengembangkan sistem hidroponik pintar berbasis metode wick sebagai media pembelajaran mapel PKK, mengintegrasikan sensor ketinggian air, sensor DHT, pompa, dan relay melalui protokol MQTT serta aplikasi mobile MIT App Inventor untuk monitoring real-time dan kontrol pompa jarak jauh.'
            }
        ],
        keyAbilities: [
            'Mengembangkan keterampilan secara berkelanjutan',
            'Manajemen waktu dan prioritas',
            'Adaptasi cepat terhadap teknologi terbaru.',
            'Pemecahan masalah dengan pendekatan sistematis',
            'Adaptif dengan perkembangan teknologi',
        ],
        education: [
            {
                institution: 'SMK Negeri 2 Depok Sleman',
                period: '2023 - 2027',
                degree: 'Sistem Informasi Jaringan dan Aplikasi',
                achievements: [
                    'Juara 3 LKS Cloud Computing Provinsi DIY 2025',
                    'Juara 3 Olimpiade Jaringan MikroTik 2025',
                    'Juara 3 LKS IT Network System Administration (ITNSA) Provinsi DIY 2026',
                ]
            },
        ],
        experience: [
            {
                company: 'PT Gamatechno Indonesia',
                position: 'DevSecOps Intern',
                period: 'Juli 2026 - Sekarang',
                responsibilities: [
                    'Membangun pipeline CI/CD untuk sinkronisasi Git antar-server, auto-deploy ke environment dev (aplikasi web dan sistem ERP), integrasi notifikasi kegagalan ke tim, serta inisiasi pemindaian keamanan (SAST/DAST).',
                    'Melakukan provisioning, konfigurasi, dan pemeliharaan server dev/production (web server, runtime PHP, dan database) serta migrasi server antar-cloud dan pusat data.',
                    'Melaksanakan reconnaissance, vulnerability scanning web/jaringan, penyusunan rekomendasi mitigasi OWASP Top 10 (Vulnerable and Outdated Components), tuning web server, investigasi malware, serta patching kerentanan kritis.',
                    'Mengelola dan melakukan troubleshooting mail server (penyesuaian branding, pengujian autentikasi LDAP ke server virtualisasi, dan pembatasan firewall IP internal) serta memperbaiki visualisasi log pada sistem monitoring.'
                ]
            },
            {
                company: 'SMK Negeri 2 Depok Sleman',
                position: 'Network Operations Center (Sukarelawan)',
                period: 'April 2025 - Sekarang',
                responsibilities: [
                    'Melakukan monitoring dan pemeliharaan infrastruktur jaringan sekolah untuk menjaga stabilitas konektivitas harian.',
                    'Menangani troubleshooting gangguan konektivitas dan penurunan performa jaringan di lingkungan sekolah.',
                    'Mengonfigurasi perangkat jaringan MikroTik (routing, firewall, dan traffic control) untuk mendukung operasional jaringan.',
                    'Menyusun dokumentasi konfigurasi dan prosedur pemeliharaan untuk menstandarkan penanganan gangguan tim.'
                ]
            },
            {
                company: 'PT Solusi Karya Technology Indonesia (SKTECH)',
                position: 'Infrastructure / DevOps Engineer (Paruh waktu)',
                period: 'April 2025 - Sekarang',
                responsibilities: [
                    'Men-deploy aplikasi web menggunakan pipeline GitLab CI/CD, melakukan load testing dengan k6, serta menangani migrasi infrastruktur dari cloud ke server on-premise.',
                    'Menyiapkan dan mengonfigurasi node Proxmox VE on-premise beserta provisioning VM Linux di dalamnya sebagai target deployment otomatis melalui GitLab CI/CD.',
                    'Melakukan troubleshooting jaringan on-premise terkait IP DHCP yang berpindah-pindah antar-subnet (teridentifikasi 3 DHCP server aktif dalam 1 domain/segmen yang sama), termasuk isolasi sumber DHCP rogue, segmentasi/VLAN, dan verifikasi stabilitas leasing IP.'
                ]
            }
        ],
        certifications: [
            {
                name: 'MikroTik Certified Network Associate (MTCNA)',
                issuer: 'MikroTik',
                date: '24 October 2025',
                credentialId: '2510NA7423',
                link: "https://ik.imagekit.io/vinsa/MTCNA.png?updatedAt=1771693666582"
            },
            {
                name: 'MikroTik Certified Traffic Control Engineer (MTCTCE)',
                issuer: 'MikroTik',
                date: '24 October 2025',
                credentialId: '2510TCE7494',
                link: "https://ik.imagekit.io/vinsa/MTCTCE.png?updatedAt=1771693849461"
            },
        ],
    }
}

const t: ComputedRef<Translation> = computed(() => translations[currentLang.value])

const contactInfo: ContactInfo[] = [
    {
        title: 'Website',
        link: 'https://vinsa.id',
        displayText: 'vinsa.id'
    },
    {
        title: 'Email',
        link: 'mailto:alvinsa.i.p@gmail.com',
        displayText: 'alvinsa.i.p@gmail.com'
    },
    {
        title: 'LinkedIn',
        link: 'https://linkedin.com/in/alvinsa-isnanda-putra',
        displayText: 'linkedin.com/in/alvinsa-isnanda-putra'
    },
    {
        title: 'GitHub',
        link: 'https://github.com/alvins5',
        displayText: 'github.com/alvins5'
    }
]

const printResume = (): void => {
    window.print()
}
</script>