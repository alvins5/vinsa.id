import type { SiteLocale } from '~/composables/useLocale'

export interface SiteTranslations {
  nav: {
    home: string
    about: string
    achievements: string
    certificates: string
    contact: string
  }
  sidebar: {
    discover: string
    openMenu: string
    closeMenu: string
  }
  footer: {
    credits: string
    resume: string
  }
  home: {
    photoAlt: string
    role: string
    ctaPrompt: string
    ctaLink: string
    seoTitle: string
    seoDescription: string
    ogTitle: string
    ogDescription: string
  }
  about: {
    heading: string
    paragraphs: string[]
    seoTitle: string
    seoDescription: string
    ogTitle: string
    ogDescription: string
  }
  achievements: {
    title: string
    seoTitle: string
    seoDescription: string
    ogTitle: string
    ogDescription: string
    items: {
      id: number
      title: string
      date: string
      image: string
    }[]
  }
  certificates: {
    title: string
    seoTitle: string
    seoDescription: string
    ogTitle: string
    ogDescription: string
    items: {
      id: number
      title: string
      date: string
      image: string
    }[]
  }
  contact: {
    title: string
    copiedToast: string
    seoTitle: string
    seoDescription: string
    ogTitle: string
    ogDescription: string
  }
  credits: {
    title: string
    description: string
    prefix: string
    linkLabel: string
    seoTitle: string
    seoDescription: string
    ogTitle: string
    ogDescription: string
  }
  error: {
    notFoundTitle: string
    genericTitle: string
    notFoundDesc: string
    genericDesc: string
    backToHome: string
  }
}

export const siteTranslations: Record<SiteLocale, SiteTranslations> = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      achievements: 'Prestasi',
      certificates: 'Sertifikat',
      contact: 'Kontak',
    },
    sidebar: {
      discover: 'Jelajahi',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    footer: {
      credits: 'Kredit',
      resume: 'Resume',
    },
    home: {
      photoAlt: 'Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer dan Profesional Tersertifikasi MikroTik',
      role: 'DevSecOps, Infrastructure & Network Engineer',
      ctaPrompt: 'Ingin mengenal saya lebih jauh?',
      ctaLink: 'Pelajari selengkapnya',
      seoTitle: 'Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer | MikroTik MTCNA & MTCTCE',
      seoDescription: 'Alvinsa Isnanda Putra, DevSecOps, Infrastructure & Network Engineer yang berfokus pada jaringan MikroTik, infrastruktur Linux, dan otomasi cloud dengan sertifikasi MTCNA dan MTCTCE.',
      ogTitle: 'Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer | MikroTik Certified',
      ogDescription: 'DevSecOps, Infrastructure & Network Engineer berbasis di Yogyakarta, Indonesia dengan sertifikasi MikroTik MTCNA & MTCTCE.',
    },
    about: {
      heading: 'Hai, saya Alvinsa Isnanda Putra!',
      paragraphs: [
        'Saya Alvinsa Isnanda Putra, siswa program studi Sistem Informasi Jaringan dan Aplikasi di SMKN 2 Depok Sleman yang berbasis di Sleman, Yogyakarta, dengan fokus pada DevSecOps, Infrastructure, dan Network Engineering.',
        'Saya telah memperoleh sertifikasi MikroTik Certified Network Associate (MTCNA) dan MikroTik Certified Traffic Control Engineer (MTCTCE), serta meraih prestasi pada kompetisi cloud computing, jaringan MikroTik, dan IT network system administration (LKS & OJM).',
      ],
      seoTitle: 'Tentang - Alvinsa Isnanda Putra',
      seoDescription: 'Kenali Alvinsa Isnanda Putra, DevSecOps, Infrastructure & Network Engineer yang berfokus pada MikroTik, infrastruktur Linux, dan cloud computing dengan sertifikasi MTCNA dan MTCTCE.',
      ogTitle: 'Tentang - Alvinsa Isnanda Putra',
      ogDescription: 'DevSecOps, Infrastructure & Network Engineer berbasis di Yogyakarta. Tersertifikasi MikroTik (MTCNA, MTCTCE), Linux Server, Docker, dan Infrastruktur Cloud.',
    },
    achievements: {
      title: 'Prestasi',
      seoTitle: 'Prestasi - Alvinsa Isnanda Putra',
      seoDescription: 'Juara 3 Olimpiade Jaringan MikroTik 2025, Juara 3 LKS Cloud Computing Provinsi DIY 2025, dan Juara 3 LKS ITNSA Provinsi DIY 2026.',
      ogTitle: 'Prestasi - Alvinsa Isnanda Putra',
      ogDescription: 'Prestasi kompetisi di bidang jaringan MikroTik, Cloud Computing, dan IT Network System Administration.',
      items: [
        {
          id: 1,
          title: 'Juara 3 Olimpiade Jaringan MikroTik 2025',
          date: '2025',
          image: 'https://ik.imagekit.io/vinsa/OJM25.jpg',
        },
        {
          id: 2,
          title: 'Juara 3 LKS Cloud Computing Provinsi DIY 2025',
          date: '2025',
          image: 'https://ik.imagekit.io/vinsa/LKSCCDIY25.jpeg',
        },
        {
          id: 3,
          title: 'Juara 3 LKS ITNSA Provinsi DIY 2026',
          date: '2026',
          image: 'https://ik.imagekit.io/vinsa/LKSITNSADIY2026.jpeg',
        },
      ],
    },
    certificates: {
      title: 'Sertifikat',
      seoTitle: 'Sertifikat - Alvinsa Isnanda Putra',
      seoDescription: 'Sertifikasi profesional: MikroTik MTCNA dan MTCTCE. Lihat kredensial jaringan terverifikasi.',
      ogTitle: 'Sertifikat - Alvinsa Isnanda Putra',
      ogDescription: 'Kredensial sertifikasi profesional MikroTik MTCNA dan MTCTCE.',
      items: [
        {
          id: 1,
          title: 'MikroTik Certified Network Associate (MTCNA)',
          date: '24 Oktober 2025',
          image: 'https://ik.imagekit.io/vinsa/MTCNA.png',
        },
        {
          id: 2,
          title: 'MikroTik Certified Traffic Control Engineer (MTCTCE)',
          date: '24 Oktober 2025',
          image: 'https://ik.imagekit.io/vinsa/MTCTCE.png',
        },
      ],
    },
    contact: {
      title: 'Kontak',
      copiedToast: 'Username Discord disalin ke clipboard!',
      seoTitle: 'Kontak - Alvinsa Isnanda Putra',
      seoDescription: 'Hubungi Alvinsa Isnanda Putra melalui email, LinkedIn, Instagram, Discord, atau Telegram.',
      ogTitle: 'Kontak - Alvinsa Isnanda Putra',
      ogDescription: 'Terhubung dengan Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer melalui email, LinkedIn, Instagram, Discord, dan Telegram.',
    },
    credits: {
      title: 'Kredit',
      description: 'Apresiasi dan terima kasih kepada pihak yang menginspirasi pembuatan situs ini.',
      prefix: 'Gaya dan desain situs web ini terinspirasi dari',
      linkLabel: 'situs web pribadi Miukyo',
      seoTitle: 'Kredit - Alvinsa Isnanda Putra',
      seoDescription: 'Apresiasi dan referensi desain situs web portofolio Alvinsa Isnanda Putra.',
      ogTitle: 'Kredit - Alvinsa Isnanda Putra',
      ogDescription: 'Apresiasi dan referensi desain situs web portofolio Alvinsa Isnanda Putra.',
    },
    error: {
      notFoundTitle: 'Halaman Tidak Ditemukan',
      genericTitle: 'Terjadi Kesalahan',
      notFoundDesc: 'Halaman yang Anda cari tidak tersedia atau telah dipindahkan.',
      genericDesc: 'Terjadi kesalahan yang tidak terduga.',
      backToHome: 'Kembali ke Beranda',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      achievements: 'Achievements',
      certificates: 'Certificates',
      contact: 'Contact',
    },
    sidebar: {
      discover: 'Discover',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    footer: {
      credits: 'Credits',
      resume: 'Resume',
    },
    home: {
      photoAlt: 'Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer and MikroTik Certified Professional',
      role: 'DevSecOps, Infrastructure & Network Engineer',
      ctaPrompt: 'Want to know more about me?',
      ctaLink: 'Learn more about me',
      seoTitle: 'Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer | MikroTik MTCNA & MTCTCE Certified',
      seoDescription: 'Alvinsa Isnanda Putra, a DevSecOps, Infrastructure & Network Engineer specializing in MikroTik and cloud infrastructure with MTCNA and MTCTCE certifications.',
      ogTitle: 'Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer | MikroTik Certified',
      ogDescription: 'DevSecOps, Infrastructure & Network Engineer specializing in MikroTik and networking. MTCNA & MTCTCE certified professional based in Yogyakarta, Indonesia.',
    },
    about: {
      heading: 'Hi, I am Alvinsa Isnanda Putra!',
      paragraphs: [
        'I am Alvinsa Isnanda Putra, an Information Systems, Networking, and Applications student at SMKN 2 Depok Sleman based in Sleman, Yogyakarta, focusing on DevSecOps, Infrastructure, and Network Engineering.',
        'I hold MikroTik Certified Network Associate (MTCNA) and MikroTik Certified Traffic Control Engineer (MTCTCE) certifications, and have won competitions in cloud computing, MikroTik networking, and IT network system administration (LKS & OJM).',
      ],
      seoTitle: 'About - Alvinsa Isnanda Putra',
      seoDescription: 'Learn about Alvinsa Isnanda Putra, a DevSecOps, Infrastructure & Network Engineer specializing in MikroTik, Linux infrastructure, and cloud computing with MTCNA and MTCTCE.',
      ogTitle: 'About - Alvinsa Isnanda Putra',
      ogDescription: 'DevSecOps, Infrastructure & Network Engineer based in Yogyakarta. Specialized in MikroTik (MTCNA, MTCTCE), Linux Servers, Docker, and Cloud Infrastructure.',
    },
    achievements: {
      title: 'Achievements',
      seoTitle: 'Achievements - Alvinsa Isnanda Putra',
      seoDescription: '3rd Place MikroTik Networking Olympiad 2025, 3rd Place LKS Cloud Computing DIY Province 2025, and 3rd Place LKS ITNSA DIY Province 2026.',
      ogTitle: 'Achievements - Alvinsa Isnanda Putra',
      ogDescription: 'Competition wins and professional milestones including MikroTik Networking Olympiad, LKS Cloud Computing, and LKS ITNSA.',
      items: [
        {
          id: 1,
          title: '3rd Place in the 2025 MikroTik Networking Olympiad',
          date: '2025',
          image: 'https://ik.imagekit.io/vinsa/OJM25.jpg',
        },
        {
          id: 2,
          title: '3rd Place in the 2025 DIY Province Cloud Computing LKS',
          date: '2025',
          image: 'https://ik.imagekit.io/vinsa/LKSCCDIY25.jpeg',
        },
        {
          id: 3,
          title: '3rd Place in the 2026 DIY Province ITNSA LKS',
          date: '2026',
          image: 'https://ik.imagekit.io/vinsa/LKSITNSADIY2026.jpeg',
        },
      ],
    },
    certificates: {
      title: 'Certificates',
      seoTitle: 'Certificates - Alvinsa Isnanda Putra',
      seoDescription: 'Professional certifications: MikroTik MTCNA and MTCTCE. View verified networking credentials.',
      ogTitle: 'Certificates - Alvinsa Isnanda Putra',
      ogDescription: 'MikroTik MTCNA and MTCTCE. Professional networking credentials and achievements.',
      items: [
        {
          id: 1,
          title: 'MikroTik Certified Network Associate (MTCNA)',
          date: '24 October 2025',
          image: 'https://ik.imagekit.io/vinsa/MTCNA.png',
        },
        {
          id: 2,
          title: 'MikroTik Certified Traffic Control Engineer (MTCTCE)',
          date: '24 October 2025',
          image: 'https://ik.imagekit.io/vinsa/MTCTCE.png',
        },
      ],
    },
    contact: {
      title: 'Contact',
      copiedToast: 'Discord username copied to clipboard!',
      seoTitle: 'Contact - Alvinsa Isnanda Putra',
      seoDescription: 'Get in touch with Alvinsa Isnanda Putra via email, LinkedIn, Instagram, Discord, or Telegram.',
      ogTitle: 'Contact - Alvinsa Isnanda Putra',
      ogDescription: 'Connect with Alvinsa Isnanda Putra - DevSecOps, Infrastructure & Network Engineer. Available via email, LinkedIn, Instagram, Discord, and Telegram.',
    },
    credits: {
      title: 'Credits',
      description: 'Acknowledgements and thanks to the people who inspired me in building this website.',
      prefix: 'The style and design of this website are inspired by',
      linkLabel: "Miukyo's personal website",
      seoTitle: 'Credits - Alvinsa Isnanda Putra',
      seoDescription: 'Acknowledgements and design credits for the portfolio website of Alvinsa Isnanda Putra.',
      ogTitle: 'Credits - Alvinsa Isnanda Putra',
      ogDescription: 'Acknowledgements and design credits for the portfolio website of Alvinsa Isnanda Putra.',
    },
    error: {
      notFoundTitle: 'Page Not Found',
      genericTitle: 'Something Went Wrong',
      notFoundDesc: 'The page you are looking for does not exist or has been moved.',
      genericDesc: 'An unexpected error occurred.',
      backToHome: 'Back to Home',
    },
  },
}
