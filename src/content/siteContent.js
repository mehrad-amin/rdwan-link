export const STORAGE_KEY = 'rdwan-bio-lang';
export const DEFAULT_LANG = 'ar';
export const COACH_RISE_INSTAGRAM_URL = 'https://www.instagram.com/coach_rise/';

export const SITE_CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    meta: {
      title: 'RDWAN FITNESS | الروابط الرسمية',
      description:
        'الصفحة الرسمية لروابط RDWAN FITNESS — مدرب لياقة بدنية متخصص في كمال الأجسام ورفع الأثقال وتطوير الأداء البدني.',
    },
    skipLink: 'انتقل إلى المحتوى الرئيسي',
    header: {
      wordmark: 'رضوان',
      wordmarkAria: 'RDWAN FITNESS — أعلى الصفحة',
      langSwitcherAria: 'تغيير اللغة',
    },
    intro: {
      brandName: 'RDWAN FITNESS',
      avatarAlt: 'الكوتش رضوان — RDWAN FITNESS',
      description:
        'مدرب لياقة بدنية متخصص في كمال الأجسام ورفع الأثقال وتطوير الأداء البدني.',
    },
    sections: {
      mainLinksLabel: 'الروابط الرئيسية',
      socialLabel: 'التواصل الاجتماعي',
    },
    links: [
      {
        id: 'website',
        icon: 'globe',
        title: 'الموقع الرسمي',
        description: 'تعرّف على خدماتي وبرامجي التدريبية.',
        url: 'https://coach-rdwan.coach-rise.workers.dev',
        featured: true,
      },
      {
        id: 'onvo',
        icon: 'link',
        title: 'صفحة Onvo',
        description: 'اكتشف المزيد من خدماتي وطرق التواصل.',
        url: 'https://onvo.me/rdwan_ab',
        featured: false,
      },
      {
        id: 'youtube',
        icon: 'youtube',
        title: 'قناة يوتيوب',
        description: 'شاهد الفيديوهات والمحتوى التدريبي.',
        url: 'https://youtu.be/ZkdlqczzIzc?si=HL7oXoNUITDMX9Ka',
        featured: false,
      },
    ],
    social: [
      {
        id: 'instagram',
        icon: 'instagram',
        label: 'إنستغرام',
        username: '@rdwan_ab',
        url: 'https://www.instagram.com/rdwan_ab?gwpx=MWk5cHE3eHVlZG53NA%3D%3D&utm_source=qr',
        ariaLabel: 'إنستغرام: @rdwan_ab (يفتح في نافذة جديدة)',
      },
      {
        id: 'x',
        icon: 'x',
        label: 'منصة X',
        username: '@rdwan_ab',
        url: 'https://x.com/rdwan_ab?s=11',
        ariaLabel: 'منصة X: @rdwan_ab (يفتح في نافذة جديدة)',
      },
    ],
    footer: {
      copyright: 'جميع الحقوق محفوظة © 2026 — RDWAN FITNESS',
      attributionPrefix: 'تصميم وتطوير بواسطة ',
      attributionBrand: 'COACH RISE',
      attributionAria: 'COACH RISE على إنستغرام (يفتح في نافذة جديدة)',
    },
    newTabHint: 'يفتح في علامة تبويب جديدة',
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    meta: {
      title: 'RDWAN FITNESS | Official Links',
      description:
        'Official link hub for RDWAN FITNESS — fitness coach specializing in bodybuilding, powerlifting, and athletic performance development.',
    },
    skipLink: 'Skip to main content',
    header: {
      wordmark: 'RDWAN',
      wordmarkAria: 'RDWAN FITNESS — Top of page',
      langSwitcherAria: 'Switch language',
    },
    intro: {
      brandName: 'RDWAN FITNESS',
      avatarAlt: 'Coach Rdwan — RDWAN FITNESS',
      description:
        'Fitness coach specializing in bodybuilding, powerlifting, and athletic performance development.',
    },
    sections: {
      mainLinksLabel: 'Key Links',
      socialLabel: 'Social Media',
    },
    links: [
      {
        id: 'website',
        icon: 'globe',
        title: 'Official Website',
        description: 'Explore my coaching services and training programs.',
        url: 'https://coach-rdwan.coach-rise.workers.dev',
        featured: true,
      },
      {
        id: 'onvo',
        icon: 'link',
        title: 'Onvo Profile',
        description: 'Explore my services and additional ways to connect.',
        url: 'https://onvo.me/rdwan_ab',
        featured: false,
      },
      {
        id: 'youtube',
        icon: 'youtube',
        title: 'YouTube Channel',
        description: 'Watch my videos and training content.',
        url: 'https://youtu.be/ZkdlqczzIzc?si=HL7oXoNUITDMX9Ka',
        featured: false,
      },
    ],
    social: [
      {
        id: 'instagram',
        icon: 'instagram',
        label: 'Instagram',
        username: '@rdwan_ab',
        url: 'https://www.instagram.com/rdwan_ab?gwpx=MWk5cHE3eHVlZG53NA%3D%3D&utm_source=qr',
        ariaLabel: 'Instagram: @rdwan_ab (opens in a new tab)',
      },
      {
        id: 'x',
        icon: 'x',
        label: 'X',
        username: '@rdwan_ab',
        url: 'https://x.com/rdwan_ab?s=11',
        ariaLabel: 'X: @rdwan_ab (opens in a new tab)',
      },
    ],
    footer: {
      copyright: 'All Rights Reserved © 2026 — RDWAN FITNESS',
      attributionPrefix: 'Designed & Developed by ',
      attributionBrand: 'COACH RISE',
      attributionAria: 'COACH RISE on Instagram (opens in a new tab)',
    },
    newTabHint: 'opens in a new tab',
  },
};

export const LANGUAGE_OPTIONS = [
  { code: 'ar', label: 'العربية', langAttr: 'ar' },
  { code: 'en', label: 'English', langAttr: 'en' },
];
