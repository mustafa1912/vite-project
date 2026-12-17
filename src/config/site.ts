/**
 * Site Configuration for Mostafa Wahba Portfolio (Apex Next.js 15 Template)
 * Compliant with Envato ThemeForest / Elements Author Standards
 */

export interface SkillItem {
  label: string;
  abbr: string;
  tag: string;
  color: string;
  bg: string;
  border: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  place: string;
  description?: string;
  bullets?: string[];
  type?: string;
  skills?: string[];
  certificateUrl?: string;
}

export interface ProjectItem {
  id: number;
  number: string;
  title: string;
  filter: "WordPress" | "React" | "Laravel" | "C#" | "HTML" | "Webflow" | "vue";
  date: string;
  cover: string;
  url?: string;
  tags: string;
  gallery: string[];
  summary?: string;
}

export const siteConfig = {
  // Theme & Meta Information
  templateName: "Mostafa Wahba | Front-End Developer Portfolio",
  version: "1.0.0",
  author: "Mostafa Wahba",
  authorUrl: "https://mostafa-wahba.vercel.app",

  // Profile Information
  name: "Mostafa Wahba",
  role: "Front-End Developer",
  shortBio:
    "Front-End Developer with 4+ years of experience building fast, responsive web apps with React, Next.js, TypeScript and Vue.js, plus custom WordPress and WooCommerce solutions. Delivered 20+ production websites, including bilingual Arabic/English products with full RTL/LTR support. Focused on performance, SEO and accessibility.",
  metaDescription:
    "Front-End Developer with 4+ years of experience in React, Next.js, TypeScript, Vue.js & WordPress. 20+ bilingual RTL/LTR sites focused on performance, SEO & accessibility.",
  avatar: "/assets/images/me/H22C1262.webp",

  // Personal Info (Resume Page)
  personalInfo: {
    firstName: "Mostafa",
    lastName: "Wahba",
    nationality: "Egyptian",
    availability: "Open to Gulf relocation / remote",
    address: "Cairo, Egypt",
    phone: "+20 100 288 3812",
    email: "mostafaw338@gmail.com",
    languages: "Arabic, English",
    linkedin: "https://www.linkedin.com/in/mostafa-wahba-dev/",
    github: "https://github.com/mustafa1912",
  },

  // Professional Statistics
  stats: [
    { value: "4+", label: "Years of Experience" },
    { value: "20+", label: "Production Websites" },
  ],

  // Social Links
  socials: [
    { name: "GitHub", url: "https://github.com/mustafa1912", icon: "fa-brands fa-github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/mostafa-wahba-dev/", icon: "fa-brands fa-linkedin-in" },
    { name: "Facebook", url: "https://www.facebook.com/mostafaw338/", icon: "fa-brands fa-facebook-f" },
  ],

  // WhatsApp Floating Widget Config
  whatsapp: {
    enabled: true,
    phoneNumber: "201002883812",
    defaultMessage: "Hello Mostafa, I visited your portfolio and would like to discuss a project with you.",
  },

  // Contact Form & EmailJS (Supports environment variables or fallback)
  contact: {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_gtk5epn",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_i97xxwh",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "Vzj89bsJsqqJOi3PU",
  },

  // Skills
  skills: [
    // Frontend
    { label: "HTML5", abbr: "H5", tag: "Frontend", color: "#e44d26", bg: "#1f0d06", border: "#4d1f0e" },
    { label: "CSS3", abbr: "C3", tag: "Frontend", color: "#264de4", bg: "#08122b", border: "#152b63" },
    { label: "JavaScript ES6+", abbr: "JS", tag: "Frontend", color: "#f7df1e", bg: "#1f1b05", border: "#4d430c" },
    { label: "TypeScript", abbr: "TS", tag: "Frontend", color: "#3178c6", bg: "#00152b", border: "#003d73" },
    { label: "React", abbr: "RC", tag: "Frontend", color: "#61dafb", bg: "#001a26", border: "#004060" },
    { label: "Next.js", abbr: "NXT", tag: "Frontend", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Vue.js", abbr: "VUE", tag: "Frontend", color: "#42b883", bg: "#001a11", border: "#004d33" },
    // State
    { label: "Redux Toolkit", abbr: "RTK", tag: "State", color: "#764abc", bg: "#150d26", border: "#35205e" },
    { label: "Zustand", abbr: "ZUS", tag: "State", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Pinia", abbr: "PIN", tag: "State", color: "#ffd859", bg: "#1f1a08", border: "#4d4012" },
    { label: "Context API", abbr: "CTX", tag: "State", color: "#61dafb", bg: "#001a26", border: "#004060" },
    // Styling
    { label: "Tailwind CSS", abbr: "TW", tag: "Styling", color: "#38bdf8", bg: "#001a28", border: "#003a50" },
    { label: "SCSS/Sass", abbr: "SASS", tag: "Styling", color: "#cd6799", bg: "#1f0e17", border: "#4d2339" },
    { label: "Bootstrap 5", abbr: "BS", tag: "Styling", color: "#7952b3", bg: "#150e24", border: "#342257" },
    // WordPress
    { label: "Custom Themes", abbr: "WP", tag: "WordPress", color: "#21759b", bg: "#071821", border: "#133d52" },
    { label: "Elementor Pro", abbr: "EL", tag: "WordPress", color: "#92003b", bg: "#1f000d", border: "#4d0020" },
    { label: "WooCommerce", abbr: "WOO", tag: "WordPress", color: "#96588a", bg: "#1c101a", border: "#452740" },
    { label: "ACF", abbr: "ACF", tag: "WordPress", color: "#00e4bc", bg: "#001f19", border: "#004d3f" },
    { label: "Custom Post Types", abbr: "CPT", tag: "WordPress", color: "#21759b", bg: "#071821", border: "#133d52" },
    { label: "WPML", abbr: "WPML", tag: "WordPress", color: "#21759b", bg: "#071821", border: "#133d52" },
    // Backend & APIs
    { label: "REST APIs", abbr: "API", tag: "Backend & APIs", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Axios", abbr: "AX", tag: "Backend & APIs", color: "#5a29e4", bg: "#110829", border: "#2b1466" },
    { label: "Fetch", abbr: "FT", tag: "Backend & APIs", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "JWT", abbr: "JWT", tag: "Backend & APIs", color: "#d63aff", bg: "#1c0824", border: "#471459" },
    { label: "PHP", abbr: "PHP", tag: "Backend & APIs", color: "#777bb4", bg: "#0d0f1a", border: "#25273d" },
    { label: "Laravel (basics)", abbr: "LAR", tag: "Backend & APIs", color: "#ff2d20", bg: "#200604", border: "#50100c" },
    // Testing
    { label: "Jest", abbr: "JEST", tag: "Testing", color: "#c21325", bg: "#210508", border: "#520c14" },
    { label: "WCAG", abbr: "A11Y", tag: "Testing", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Cross-browser and Responsive Testing", abbr: "QA", tag: "Testing", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    // Optimization
    { label: "Technical SEO", abbr: "SEO", tag: "Optimization", color: "#22d3ee", bg: "#001a28", border: "#003a50" },
    { label: "Core Web Vitals", abbr: "CWV", tag: "Optimization", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Cloudflare CDN", abbr: "CF", tag: "Optimization", color: "#f38020", bg: "#211205", border: "#522d0c" },
    { label: "Google Analytics", abbr: "GA", tag: "Optimization", color: "#e37400", bg: "#211100", border: "#522a00" },
    // Tools
    { label: "Git", abbr: "GIT", tag: "Tools", color: "#f05032", bg: "#210c08", border: "#521e14" },
    { label: "GitHub", abbr: "GH", tag: "Tools", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Vercel", abbr: "VCL", tag: "Tools", color: "#0D5257", bg: "var(--bg-surface)", border: "var(--border-color)" },
    { label: "Figma", abbr: "FIG", tag: "Tools", color: "#a259ff", bg: "#170d26", border: "#39205e" },
    { label: "VS Code", abbr: "VSC", tag: "Tools", color: "#007acc", bg: "#001321", border: "#003052" },
    { label: "Photoshop", abbr: "PS", tag: "Tools", color: "#31a8ff", bg: "#081826", border: "#143c5e" },
  ] as SkillItem[],

  // Experience Timeline
  experience: [
    {
      time: "May 2026 – Present",
      title: "Front-End & WordPress Developer",
      place: "PureSoft",
      type: "Egypt",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Zustand", "WordPress", "WooCommerce"],
      bullets: [
        "Build and maintain responsive web apps with React, Next.js (SSR/SSG), TypeScript and Tailwind CSS, using Redux Toolkit/Zustand.",
        "Develop custom WordPress themes and Elementor/WooCommerce solutions.",
        "Integrate REST APIs and improve performance, technical SEO and Core Web Vitals.",
        "Collaborate with designers and back-end developers.",
      ],
    },
    {
      time: "2024 – Apr 2026",
      title: "Freelance Front-End Developer (Part-time)",
      place: "Self-Employed",
      type: "Remote",
      skills: ["React", "Vue.js", "Pinia", "WordPress", "WPML", "ACF", "Elementor"],
      bullets: [
        "Delivered client projects with React, Vue.js and WordPress, from requirements to post-launch support.",
        "Built bilingual Arabic/English WordPress websites with WPML and full RTL/LTR support.",
        "Designed and launched the Insider Menofia news platform and built the Tashteeb cost estimator.",
      ],
    },
    {
      time: "2022 – 2024",
      title: "Front-End & WordPress Developer",
      place: "NajezSoft",
      type: "Egypt",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Laravel", "WordPress", "WooCommerce", "Figma"],
      bullets: [
        "Developed responsive websites and web apps with HTML, CSS, JavaScript and React.",
        "Built the bilingual Al-Motamizon website with Laravel.",
        "Built custom WordPress themes and WooCommerce stores.",
        "Converted Figma designs into pixel-perfect interfaces.",
      ],
    },
  ] as TimelineItem[],

  // Education & Certifications
  education: [
    {
      time: "2023",
      title: "B.Sc. in Computer Science",
      place: "Menoufia University",
      type: "Bachelor's Degree",
      skills: ["Computer Science"],
      description: "Bachelor of Science in Computer Science from Menoufia University.",
    },
    {
      time: "2026 - March",
      title: "Modern JavaScript: ES6 and beyond",
      place: "MaharaTech - ITI",
      type: "Professional Certification",
      skills: ["ES6+", "Async JS", "Modules"],
      description: "Advanced mastery of modern ECMAScript specifications, asynchronous patterns, modules, and reactive JavaScript concepts.",
      certificateUrl: "https://drive.google.com/file/d/1AybJLjU-OedLxZCCd5HQ8ux0qQp8dTzk/view?usp=drive_link",
    },
    {
      time: "2026 - March",
      title: "UX Design Fundamentals",
      place: "MaharaTech - ITI",
      type: "Design Certification",
      skills: ["UI/UX", "Wireframing", "Design Systems"],
      description: "Foundational user experience design, cognitive hierarchy, wireframing, usability testing, and design systems.",
      certificateUrl: "https://drive.google.com/file/d/1hVBaE8zNXdZW_0m4MTuYySTGYvkCTIkF/view?usp=drive_link",
    },
    {
      time: "2022 - May",
      title: "React JS",
      place: "MaharaTech - ITI",
      type: "Frontend Certification",
      skills: ["React.js", "Hooks", "Component Architecture"],
      description: "Fast, scalable, and modern component-driven web application engineering using React architecture.",
      certificateUrl: "https://drive.google.com/file/d/1NMyXoeObIqROkRpw7NtXyHRwPiVQWSTy/view?usp=sharing",
    },
    {
      time: "2022 - March",
      title: "JavaScript language",
      place: "MaharaTech - ITI",
      type: "Core Programming",
      skills: ["JavaScript", "DOM APIs", "Event Loop"],
      description: "Comprehensive program covering core JavaScript programming, asynchronous event loop, and DOM APIs.",
      certificateUrl: "https://drive.google.com/file/d/1IllikQFLKryBLU1saBMqiP9zN9rDPJk3/view?usp=drive_link",
    },
    {
      time: "2021 - November",
      title: "Front End Web Development Professional",
      place: "Udacity",
      type: "Nanodegree",
      skills: ["Frontend", "Responsive CSS", "Build Tools"],
      description: "Nanodegree program covering modern JavaScript, responsive CSS grid architectures, and interactive SPAs.",
      certificateUrl: "https://drive.google.com/file/d/1mssGMKomiRFzE5XzSywFOgaBbq97j-pU/view?usp=drive_link",
    },
    {
      time: "2021 - September",
      title: "Web Development Challenger",
      place: "Udacity",
      type: "Nanodegree Foundation",
      skills: ["HTML5", "CSS3", "JavaScript"],
      description: "Web development fundamentals translating UI/UX concepts into accessible, standards-compliant websites.",
      certificateUrl: "https://drive.google.com/file/d/11wHZ21qIkgeIOiSo_FV5gLfWaNgbqULR/view?usp=drive_link",
    },
  ] as TimelineItem[],

  // Portfolio Filters
  portfolioFilters: ["All", "vue", "React", "Webflow", "WordPress", "Laravel", "C#", "HTML"] as const,

  // Portfolio Projects (All 33 authentic projects with real, valid images)
  projects: [
    {
      id: 107,
      number: "01",
      title: "SOLID Law Firm",
      filter: "Laravel",
      date: "Dec 2026",
      cover: "/assets/images/solid1_result.webp",
      url: "https://solid-lawfirm.com/",
      tags: "Laravel · PHP · Livewire · Tailwind CSS · Bilingual (AR/EN) · SEO",
      gallery: Array.from({ length: 10 }, (_, i) => `/assets/images/solid${i + 1}_result.webp`),
      summary: "Bilingual Arabic/English corporate law firm website built with Laravel, Livewire, and Tailwind CSS, featuring full RTL/LTR layouts, practice areas, insights, and consultation scheduling.",
    },
    {
      id: 103,
      number: "02",
      title: "Dar Al-Omran",
      filter: "React",
      date: "Nov 2026",
      cover: "/assets/images/daralomran-1.png",
      url: "https://daralomran-realestate.vercel.app",
      tags: "Next.js · React 19 · TypeScript · Tailwind CSS · Vercel · Bilingual (AR/EN)",
      gallery: Array.from({ length: 19 }, (_, i) => `/assets/images/daralomran-${i + 1}.png`),
      summary: "Bilingual Arabic/English luxury real estate platform with full RTL/LTR layouts, multi-filter property search, dynamic listing pages, and consultation forms.",
    },
    {
      id: 105,
      number: "03",
      title: "Tashteeb",
      filter: "vue",
      date: "10/2026",
      cover: "/assets/images/tashteeb1_result.webp",
      url: "https://tashteeb-pi.vercel.app",
      tags: "Vue.js · Pinia · JavaScript · Charts · Local Storage · Arabic/English (RTL)",
      gallery: Array.from({ length: 17 }, (_, i) => `/assets/images/tashteeb${i + 1}_result.webp`),
      summary: "Interactive apartment finishing cost estimator with Pinia state management, material price index charts, tier comparisons, and Arabic/English RTL support.",
    },
    {
      id: 7,
      number: "04",
      title: "Insider Menofia",
      filter: "WordPress",
      date: "Oct 2025",
      cover: "/assets/images/insidermenofia1.webp",
      url: "https://insidermenofia.com",
      tags: "WordPress · ACF · Elementor · Cloudflare · SEO",
      gallery: Array.from({ length: 7 }, (_, i) => `/assets/images/insidermenofia${i + 1}.webp`),
      summary: "Scalable WordPress news platform built with ACF, custom post types, Cloudflare CDN, and technical SEO, earning 5.7K+ monthly search impressions.",
    },
    {
      id: 10,
      number: "05",
      title: "Al-Motamizon",
      filter: "Laravel",
      date: "Dec 2023",
      cover: "/assets/images/al-motamizon1_result.webp",
      url: "https://al-motamizon.com/en",
      tags: "Laravel · PHP · Blade · Arabic/English (RTL/LTR) · SEO",
      gallery: Array.from({ length: 7 }, (_, i) => `/assets/images/al-motamizon${i + 1}_result.webp`),
      summary: "Bilingual Arabic/English corporate website for a contracting company built with Laravel, localized routes (/ar, /en), RTL/LTR layouts, and dynamic project pages.",
    },
    {
      id: 106,
      number: "06",
      title: "4d",
      filter: "Webflow",
      date: "10/2026",
      cover: "/assets/images/4d1_result.webp",
      url: "https://4d.sa",
      tags: "Webflow · Creative Agency · Interactive UI/UX · Responsive Web Design",
      gallery: Array.from({ length: 8 }, (_, i) => `/assets/images/4d${i + 1}_result.webp`),
      summary: "Modern digital agency website built with Webflow featuring dynamic interactions, sleek animations, and responsive layout.",
    },
    {
      id: 104,
      number: "07",
      title: "mepco",
      filter: "WordPress",
      date: "Nov 2026",
      cover: "/assets/images/mepco1_result.webp",
      url: "https://mepco-tds.com/",
      tags: "WordPress · Elementor · Power Systems · Grid Integration · Engineering Design · Responsive Design",
      gallery: Array.from({ length: 8 }, (_, i) => `/assets/images/mepco${i + 1}_result.webp`),
    },
    {
      id: 100,
      number: "08",
      title: "hurghadaway",
      filter: "WordPress",
      date: "Jul 2026",
      cover: "/assets/images/hurghadaway1_result.webp",
      url: "https://hurghadaway.com/",
      tags: "WordPress · Custom Theme · Responsive Design · SEO",
      gallery: Array.from({ length: 7 }, (_, i) => `/assets/images/hurghadaway${i + 1}_result.webp`),
    },
    {
      id: 101,
      number: "09",
      title: "ROI Development",
      filter: "WordPress",
      date: "Jul 2026",
      cover: "/assets/images/roi-development1_result.webp",
      url: "https://roi-development.com/",
      tags: "WordPress · Custom Theme · Responsive Design · SEO",
      gallery: Array.from({ length: 7 }, (_, i) => `/assets/images/roi-development${i + 1}_result.webp`),
    },
    {
      id: 102,
      number: "10",
      title: "Academy Pure Soft",
      filter: "WordPress",
      date: "Jul 2026",
      cover: "/assets/images/academy.pure-soft1_result.webp",
      url: "https://academy.pure-soft.com/",
      tags: "WordPress · Custom Theme · Responsive Design · SEO",
      gallery: Array.from({ length: 11 }, (_, i) => `/assets/images/academy.pure-soft${i + 1}_result.webp`),
    },
    {
      id: 1,
      number: "11",
      title: "Enterprise ERP System",
      filter: "React",
      date: "Jun 2026",
      cover: "/assets/images/erp1_result.webp",
      url: "#",
      tags: "React 19 · TypeScript · Laravel 12 · Tailwind 4 · ERP",
      gallery: Array.from({ length: 8 }, (_, i) => `/assets/images/erp${i + 1}_result.webp`),
    },
    {
      id: 2,
      number: "12",
      title: "Saif_dK Project",
      filter: "HTML",
      date: "May 2026",
      cover: "/assets/images/Saif_dK1.webp",
      url: "https://mustafa1912.github.io/Saif_dK/",
      tags: "HTML5 · CSS3 · JavaScript · Three.js · GSAP · Lenis · Cyberpunk HUD",
      gallery: Array.from({ length: 11 }, (_, i) => `/assets/images/Saif_dK${i + 1}.webp`),
    },
    {
      id: 3,
      number: "13",
      title: "nutramena Project",
      filter: "WordPress",
      date: "May 2026",
      cover: "/assets/images/nutramena1.webp",
      url: "https://nutramena.com/",
      tags: "WordPress · WooCommerce · Elementor · Responsive Design · SEO",
      gallery: Array.from({ length: 13 }, (_, i) => `/assets/images/nutramena${i + 1}.webp`),
    },
    {
      id: 4,
      number: "14",
      title: "issgroups Project",
      filter: "WordPress",
      date: "Mar 2026",
      cover: "/assets/images/issgroups1.webp",
      url: "https://issgroups.com/",
      tags: "WordPress · Custom Theme · Responsive Design · SEO · Performance",
      gallery: Array.from({ length: 10 }, (_, i) => `/assets/images/issgroups${i + 1}.webp`),
    },
    {
      id: 5,
      number: "15",
      title: "chitotech Project",
      filter: "WordPress",
      date: "Jan 2026",
      cover: "/assets/images/chitotech1.webp",
      url: "https://chitotech-egypt.com/",
      tags: "WordPress · WooCommerce · Elementor · Responsive Design · SEO",
      gallery: Array.from({ length: 5 }, (_, i) => `/assets/images/chitotech${i + 1}.webp`),
    },
    {
      id: 6,
      number: "16",
      title: "KanbanBoard Project",
      filter: "React",
      date: "Oct 2025",
      cover: "/assets/images/KanbanBoard1.webp",
      url: "",
      tags: "React · Kanban Board · Drag & Drop · State Management · SPA",
      gallery: Array.from({ length: 3 }, (_, i) => `/assets/images/KanbanBoard${i + 1}.webp`),
    },
    {
      id: 8,
      number: "17",
      title: "ugec Project",
      filter: "WordPress",
      date: "Nov 2024",
      cover: "/assets/images/ugec1_result.webp",
      url: "",
      tags: "WordPress · Elementor · ACF · Responsive Design · SEO",
      gallery: Array.from({ length: 4 }, (_, i) => `/assets/images/ugec${i + 1}_result.webp`),
    },
    {
      id: 9,
      number: "18",
      title: "jawdaconsultant Project",
      filter: "WordPress",
      date: "Jan 2024",
      cover: "/assets/images/jawdaconsultant1_result.webp",
      url: "https://jawdaconsultant.com",
      tags: "WordPress · Elementor · ACF · Responsive Design · SEO",
      gallery: [
        "/assets/images/jawdaconsultant1_result.webp",
        "/assets/images/jawdaconsultant3_result.webp",
        "/assets/images/jawdaconsultant4_result.webp",
      ],
    },
    {
      id: 11,
      number: "19",
      title: "ghulam Project",
      filter: "Laravel",
      date: "Nov 2023",
      cover: "/assets/images/ghulam1_result.webp",
      url: "https://ghulam.najezsoft.com/ar",
      tags: "Laravel · PHP · Custom Development · MySQL · Bootstrap · Responsive Design",
      gallery: [1, 2, 3, 4, 5, 6, 7, 9].map((n) => `/assets/images/ghulam${n}_result.webp`),
    },
    {
      id: 12,
      number: "20",
      title: "noorcontrol Project",
      filter: "Laravel",
      date: "Nov 2023",
      cover: "/assets/images/noorcontrol1_result.webp",
      url: "https://noorcontrol.com/",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: Array.from({ length: 7 }, (_, i) => `/assets/images/noorcontrol${i + 1}_result.webp`),
    },
    {
      id: 13,
      number: "21",
      title: "asiaf Project",
      filter: "Laravel",
      date: "Oct 2023",
      cover: "/assets/images/asiaf1_result.webp",
      url: "https://www.asiaf.com.sa/",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: Array.from({ length: 5 }, (_, i) => `/assets/images/asiaf${i + 1}_result.webp`),
    },
    {
      id: 14,
      number: "22",
      title: "kfs-hiet Project",
      filter: "React",
      date: "Aug 2023",
      cover: "/assets/images/kfs-hiet1_result.webp",
      url: "https://kfs-hiet.edu.eg/",
      tags: "React · Custom Development · Responsive Design · SPA · API Integration",
      gallery: Array.from({ length: 10 }, (_, i) => `/assets/images/kfs-hiet${i + 1}_result.webp`),
    },
    {
      id: 15,
      number: "23",
      title: "citysquares Project",
      filter: "Laravel",
      date: "Jul 2023",
      cover: "/assets/images/citysquares1_result.webp",
      url: "https://citysquares.com.eg/ar",
      tags: "Laravel · PHP · Blade · Arabic/English (RTL/LTR) · Responsive Design · SEO",
      gallery: Array.from({ length: 7 }, (_, i) => `/assets/images/citysquares${i + 1}_result.webp`),
    },
    {
      id: 16,
      number: "24",
      title: "osqufia Project",
      filter: "Laravel",
      date: "Jun 2023",
      cover: "/assets/images/osqufia1_result.webp",
      url: "",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: Array.from({ length: 16 }, (_, i) => `/assets/images/osqufia${i + 1}_result.webp`),
    },
    {
      id: 17,
      number: "25",
      title: "whitesand Project",
      filter: "Laravel",
      date: "Nov 2021",
      cover: "/assets/images/whitesand1_result.webp",
      url: "https://www.whitesand-eg.com/",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: Array.from({ length: 5 }, (_, i) => `/assets/images/whitesand${i + 1}_result.webp`),
    },
    {
      id: 18,
      number: "26",
      title: "us Project",
      filter: "Laravel",
      date: "May 2023",
      cover: "/assets/images/us1_result.webp",
      url: "",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: Array.from({ length: 9 }, (_, i) => `/assets/images/us${i + 1}_result.webp`),
    },
    {
      id: 19,
      number: "27",
      title: "CMS Project",
      filter: "React",
      date: "Feb 2021",
      cover: "/assets/images/cms_result.webp",
      url: "",
      tags: "React · Custom CMS · REST API · Responsive Design · SPA",
      gallery: ["/assets/images/cms_result.webp"],
    },
    {
      id: 20,
      number: "28",
      title: "HCR Project",
      filter: "C#",
      date: "Feb 2021",
      cover: "/assets/images/hcr1_result.webp",
      url: "",
      tags: "C# · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: ["/assets/images/hcr1_result.webp"],
    },
    {
      id: 21,
      number: "29",
      title: "naseq Project",
      filter: "Laravel",
      date: "Feb 2021",
      cover: "/assets/images/naseq8_result.webp",
      url: "",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: ["/assets/images/naseq8_result.webp"],
    },
    {
      id: 22,
      number: "30",
      title: "thite Project",
      filter: "Laravel",
      date: "Feb 2021",
      cover: "/assets/images/thite1_result.webp",
      url: "https://thiet.edu.eg/ar",
      tags: "C# · ASP.NET · JavaScript · HTML5 · CSS3 · Responsive Design",
      gallery: Array.from({ length: 6 }, (_, i) => `/assets/images/thite${i + 1}_result.webp`),
    },
    {
      id: 23,
      number: "31",
      title: "henkleez Project",
      filter: "Laravel",
      date: "Feb 2021",
      cover: "/assets/images/henkleez7_result.webp",
      url: "https://www.henkleez.com/ar",
      tags: "Laravel · PHP · JavaScript · HTML5 · CSS3 · Bootstrap · Responsive Design",
      gallery: ["/assets/images/henkleez7_result.webp"],
    },
    {
      id: 24,
      number: "32",
      title: "market Project",
      filter: "HTML",
      date: "Feb 2020",
      cover: "/assets/images/market9_result.webp",
      url: "",
      tags: "HTML5 · CSS3 · JavaScript · E-Commerce UI · Responsive Design",
      gallery: [
        "/assets/images/market9_result.webp",
        "/assets/images/market1_result.webp",
        "/assets/images/market2_result.webp",
        "/assets/images/market3_result.webp",
        "/assets/images/market4_result.webp",
        "/assets/images/market5_result.webp",
      ],
    },
    {
      id: 25,
      number: "33",
      title: "dashboed Project",
      filter: "HTML",
      date: "Feb 2020",
      cover: "/assets/images/dashboed7_result.webp",
      url: "",
      tags: "HTML5 · CSS3 · JavaScript · Dashboard UI · Responsive Design",
      gallery: [
        "/assets/images/dashboed7_result.webp",
        "/assets/images/dashboed1_result.webp",
        "/assets/images/dashboed2_result.webp",
        "/assets/images/dashboed3_result.webp",
        "/assets/images/dashboed4_result.webp",
        "/assets/images/dashboed5_result.webp",
        "/assets/images/dashboed6_result.webp",
      ],
    },
  ] as ProjectItem[],
};
