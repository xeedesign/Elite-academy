export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Elite_Academy_Logo_8e7f8aff.png',
  founder: '/assets/webp/saleha_khan.webp',
  heroFinanceStudents: '/src/assets/images/hero_indian_academy_corporate_1797575825612.webp',
  heroFinanceDesk: '/src/assets/images/hero_indian_corporate_study_1797575826096.webp',
  accaGlobalStudy: '/src/assets/images/acca_global_study_1796885825850.webp',
  mentoringClassroom: '/src/assets/images/about_mentoring_color_1797498828754.webp',
  aboutStoryCampus: '/src/assets/images/about_story_study_clean_1797498869330.webp',
  softwareWorkspace: '/src/assets/images/courses_software_color_1797498829888.webp',
  ukAdvisory: '/src/assets/images/uk_accounting_advisory_1796885828382.webp',
  contactMumbaiStudio: '/src/assets/images/contact_mumbai_studio_1796885829137.webp',
} as const;

export const IMAGE_DIMENSIONS = {
  logo: {width: 5000, height: 1205},
  founder: {width: 652, height: 1334},
  landscape16x9: {width: 1280, height: 714},
  heroDesk: {width: 800, height: 447},
  contactLandscape: {width: 1376, height: 768},
  editorial4x3: {width: 1200, height: 896},
} as const;

export const SITE_CONFIG = {
  brandName: 'Elite Academy',
  tagline: 'Nurturing Aspirants',
  foundedYear: '2020',
  address: 'Mumbai, Maharashtra',
  email: 'info@eliteacademy.biz',
  phonePrimary: '+91 9987482977',
  phonePrimaryHref: 'tel:+919987482977',
  phoneSecondary: '+91 9152223877',
  phoneSecondaryHref: 'tel:+919152223877',
  whatsappNumber: '919152223877',
  whatsappHref:
    'https://wa.me/919152223877?text=Hello%20Elite%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20your%20ACCA%20and%20accounting%20courses.',
  businessHours: '9 AM – 5 PM, weekdays',
  responsePromise:
    'Give us a call or drop by anytime, we endeavour to answer all enquiries within 24 hours on business days.',
  facebookLabel: 'Elite Academy (ACCA)',
  facebookUrl: 'https://www.facebook.com/eliteudaipur/',
  instagramLabel: '@elite.mumbai',
  instagramUrl: 'https://www.instagram.com/elite.mumbai/',
} as const;

export const HERO_CONTENT = {
  kicker: 'Welcome to Elite Academy',
  heading: 'Start your career in finance with ACCA',
  description:
    'Empowering ACCA students and accounting professionals in India, the UK and the Gulf with globally recognized training and UK-based accounting service expertise. Join the most forward-thinking accountancy body and start your journey today.',
  pillars: [
    'ACCA Tuition – Online & Offline',
    'Software Training: Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI, Free\u00A0Agent and Iris',
    'UK Accounting Services: VAT Returns, Corp Tax, Self-Assessments',
    'Real-world Case Studies & Job Support',
  ],
} as const;

export interface HighlightItem {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
}

export const ACADEMY_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'acca-students',
    value: '1000+',
    numericTarget: 1000,
    suffix: '+',
    label: '1000+ ACCA students trained across India, UK & the Gulf.',
  },
  {
    id: 'software-certified',
    value: '500+',
    numericTarget: 500,
    suffix: '+',
    label: '500+ students certified in Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI, Free\u00A0Agent and Iris',
  },
  {
    id: 'mentoring',
    value: '1-on-1',
    label: 'Personalized mentoring and progress tracking',
  },
  {
    id: 'placement-assistance',
    value: '99%',
    numericTarget: 99,
    suffix: '%',
    label: '99% Placement Assistance',
  },
];

export const ACCA_INFO = {
  heading: 'What is ACCA?',
  paragraph:
    'ACCA is the Association of Chartered Certified Accountants. ACCA is a thriving global community of 241,000 members and 542,000 future members based in 178 countries that upholds the highest professional and ethical values. ACCA believe that accountancy is a cornerstone profession of society that supports both the private and public sectors. That’s why they’re committed to the development of a strong global accountancy profession and the many benefits that this brings to organisations, individuals and society. Since 1904 being a force for public good has been embedded in ACCA purpose.',
  stats: [
    {value: '241,000', label: 'Members'},
    {value: '542,000', label: 'Future Members'},
    {value: '178', label: 'Countries'},
    {value: '1904', label: 'Force for Public Good Since'},
  ],
} as const;

export interface CourseOffering {
  id: string;
  title: string;
  category: 'ACCA Tuition' | 'Software Training';
  mode?: string;
  details?: string[];
  featured?: boolean;
}

export const COURSE_OFFERINGS: CourseOffering[] = [
  {
    id: 'acca-tuition',
    title: 'ACCA Tuition – Online & Offline',
    category: 'ACCA Tuition',
    mode: 'Online & Offline',
    details: [
      '1000+ ACCA students trained across India, UK & the Gulf.',
      'Personalized mentoring and progress tracking',
      'Real-world Case Studies & Job Support',
    ],
    featured: true,
  },
  {id: 'xero', title: 'Xero', category: 'Software Training'},
  {id: 'quickbooks', title: 'QuickBooks', category: 'Software Training'},
  {id: 'dext', title: 'Dext', category: 'Software Training'},
  {id: 'hubdoc', title: 'Hubdoc', category: 'Software Training'},
  {id: 'clear-books', title: 'Clear Books', category: 'Software Training'},
  {id: 'power-bi', title: 'Power BI', category: 'Software Training'},
  {id: 'freeagent', title: 'FreeAgent', category: 'Software Training'},
  {id: 'iris', title: 'IRIS', category: 'Software Training'},
];

export const ABOUT_STORY = {
  heading: 'Our Story',
  paragraphs: [
    'Founded in 2020, Elite Academy was created with a clear purpose: to bridge the gap between academic qualifications and practical expertise in global accounting. We recognized a growing demand for accounting professionals who are not just qualified, but job-ready and equipped with international software and compliance skills. Since then, we have been dedicated to empowering ACCA students, finance professionals, entrepreneurs, and bookkeeping enthusiasts across India, UK and the Gulf.',
  ],
  mission:
    'Our mission is to help every student, bookkeeper, or entrepreneur gain confidence in global accounting standards and practices.',
  serviceAssurance:
    'Whether you’re a sole trader, limited company, or freelancer, our team ensures reliable and transparent service.',
} as const;

export interface UkServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export const UK_SERVICES: UkServiceItem[] = [
  {
    id: 'vat-returns',
    index: '01',
    title: 'VAT Returns',
    summary: 'HMRC-compliant, timely, and accurate',
  },
  {
    id: 'self-assessment',
    index: '02',
    title: 'Self-Assessment Tax Returns',
    summary: 'From data collection to filing',
  },
  {
    id: 'year-end-corp-tax',
    index: '03',
    title: 'Year-End Accounts & Corporation Tax',
    summary: 'Full preparation and CT600 submission',
  },
  {
    id: 'tax-planning',
    index: '04',
    title: 'Tax Planning',
    summary: 'Strategic advice to maximise tax efficiency',
  },
  {
    id: 'payroll',
    index: '05',
    title: 'Payroll',
    summary: 'Accurate processing and timely submissions',
  },
  {
    id: 'business-advisory',
    index: '06',
    title: 'Business Advisory',
    summary: 'Expert guidance for smarter business decisions and sustainable growth.',
  },
];

export const UK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description: 'Understand your needs and business type',
  },
  {
    step: '02',
    title: 'Document Review & Access Setup',
    description: 'Secure cloud-based processing',
  },
  {
    step: '03',
    title: 'Accurate Processing & Reports',
    description: 'Real-time updates and summaries',
  },
  {
    step: '04',
    title: 'Filing & Follow-up',
    description: 'We submit and deal with HMRC correspondence',
  },
] as const;

export const MEET_MAKERS = {
  heading: 'Meet the Makers',
  subheading: 'Driven by Passion, Backed by Expertise',
  paragraphs: [
    'Behind Elite Academy is a team of qualified accountants, educators, and industry specialists who are committed to delivering high-impact learning. Our trainers bring years of hands-on experience in UK accounting, ACCA tutoring, and international compliance—ensuring that every course is grounded in both theory and real-world practice.',
    'We don’t just teach—we mentor, guide, and elevate every learner’s journey toward success.',
  ],
} as const;

export const FOUNDER_PROFILE = {
  name: 'Saleha Khan',
  role: 'Founder & CEO',
  credentials:
    'Saleha Khan – Founder | FCCA | UK Accounting Specialist | Global Accounting Software Trainer',
  image: BRAND_ASSETS.founder,
  bio: [
    'With a clear mission to empower the next generation of finance professionals, Saleha founded Elite Academy in 2020. As a visionary leader and hands-on educator, she plays a pivotal role in every aspect of the academy, from developing career-focused curricula and mentoring students to managing operations and client engagements.',
    'Her deep expertise in UK accounting and her global perspective make Elite Academy a trusted name in practical and professional finance training.',
  ],
} as const;

export const ORGANIZATION_HISTORY = {
  heading: 'Organization History',
  paragraphs: [
    'Elite Academy was founded with a simple yet powerful vision, to make globally recognised accounting qualifications like ACCA accessible, affordable, and empowering for ambitious learners. What started as a focused initiative in India has grown into a trusted institution with a strong footprint across multiple Indian states and an expanding global student base, including learners from the Gulf region and the UK.',
    'Over the past several years, our journey has been marked by resilience, innovation, and an unshakable commitment to student success. We’ve continuously evolved to meet the changing needs of the accounting and finance world, integrating technology, professional mentoring, and real-world insights into our teaching approach.',
    'But what truly defines Elite Academy is not just how we teach, it’s the lives we’ve helped transform. Each student’s success story is a reflection of our mission: to uplift, empower, and equip future professionals for careers that go beyond borders.',
  ],
  tagline: 'to uplift, empower, and equip future professionals for careers that go beyond borders.',
} as const;

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'reeve-crasto',
    name: 'Reeve Crasto',
    role: 'Student',
    quote:
      'The teaching is very easy to understand. Classes are regular, full guidance is given for exams.',
    image: '/assets/webp/reeve_crasto.webp',
  },
  {
    id: 'abdur-rehman',
    name: 'Abdur Rehman',
    role: 'Student',
    quote:
      'I was there for F6 and these are the conclusions which can be drawn upon. Practical life case studies and insights provided by the facilities help in incorporating a logical approach towards the topics and a deeper understanding of the subject.',
    image: '/assets/webp/abdur_rehman.webp',
  },
  {
    id: 'adnan-rasool-patel',
    name: 'Adnan Rasool Patel',
    role: 'Student',
    quote:
      'Elite Academy helped me to start my career in Finance and Accounting. Started my journey with ACCA. Faculties are qualified and very helpful. They are available 24/7 for their guidance. The best part is online classess and recordings. Mocks and doubts sessions are so helpful to clear the exams.',
    image: '/assets/webp/adnan_rasool_patel.webp',
  },
  {
    id: 'shah-atique-ahmed',
    name: 'Shah Atique Ahmed',
    role: 'Student',
    quote:
      "I'm pursuing my ACCA from Elite Academy. I must say that they are providing outclass services, ongoing support, professional development and job assistance. All teachers are qualified and very helpful and available most of the time to help us. Looking forward to completing my journey with Elite",
    image: '/assets/webp/shah_atique_ahmed.webp',
  },
];
