import { Inter, JetBrains_Mono } from 'next/font/google'
import { clsx } from 'clsx'
import Script from 'next/script'
import { ThemeToggle } from '@/app/components/theme-toggle'
import { ClientLayoutWrapper } from '@/app/components/client-layout-wrapper'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Fakhriddin - Backend Developer | Go & Python Expert',
    template: '%s | Fakhriddin Portfolio'
  },
  description: 'Premium backend developer specializing in Go, Python, REST APIs, PostgreSQL, and Redis. ALIF Academy certified with 3+ years of experience building scalable microservices and enterprise systems.',
  keywords: [
    'Go Developer', 'Golang', 'Python Backend', 'REST API', 'PostgreSQL', 'Redis', 'Docker', 
    'Microservices', 'Backend Development', 'API Design', 'System Architecture', 'ALIF Academy',
    'Full Stack Developer', 'Database Design', 'CI/CD', 'Git', 'Testing'
  ],
  authors: [{ name: 'Fakhriddin Makhamadkhonzoda', url: 'https://github.com/fakha2009' }],
  creators: [{ name: 'Fakhriddin Makhamadkhonzoda' }],
  publisher: 'Fakhriddin Portfolio',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Fakhriddin Portfolio',
    startupImage: [
      {
        url: '/apple-startup.png',
        media: '(device-width: 768px) and (device-height: 1024px)'
      }
    ]
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  metadataBase: new URL('https://fakhriddin.dev'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en',
      'ru-RU': '/ru',
    }
  },
  openGraph: {
    title: 'Fakhriddin - Backend Developer | Go & Python Expert',
    description: 'Premium backend developer specializing in Go, Python, REST APIs, PostgreSQL, and Redis. ALIF Academy certified with 3+ years experience.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Fakhriddin Portfolio',
    url: 'https://fakhriddin.dev',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Fakhriddin - Backend Developer Portfolio'
      },
      {
        url: '/og-image-square.png',
        width: 1200,
        height: 1200,
        alt: 'Fakhriddin - Backend Developer'
      }
    ],
    countryName: 'Tajikistan',
    emails: ['fakhridinkon2009@gmail.com'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fakhriddin - Backend Developer | Go & Python Expert',
    description: 'Premium backend developer specializing in Go, Python, REST APIs, PostgreSQL, and Redis. ALIF Academy certified.',
    site: '@fakhriddin_dev',
    creator: '@fakhriddin_dev',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  category: 'technology',
}

// Enhanced Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Fakhriddin Makhamadkhonzoda",
  "alternateName": "fakha2009",
  "jobTitle": ["Backend Developer", "Go Developer", "Python Developer"],
  "description": "Premium backend developer specializing in Go, Python, REST APIs, PostgreSQL, and Redis with 3+ years of experience",
  "url": "https://fakhriddin.dev",
  "image": "https://fakhriddin.dev/profile-image.jpg",
  "sameAs": [
    "https://github.com/fakha2009",
    "https://linkedin.com/in/fakhriddin",
    "https://twitter.com/fakhriddin_dev"
  ],
  "knowsAbout": [
    "Go Programming",
    "Golang",
    "Python Development",
    "Django",
    "FastAPI",
    "REST API Design",
    "GraphQL",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Kubernetes",
    "Backend Development",
    "Microservices",
    "System Design",
    "Database Architecture",
    "API Development",
    "Cloud Computing",
    "DevOps",
    "CI/CD",
    "Git",
    "Testing",
    "Agile"
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "ALIF Academy",
    "url": "https://alif.academy",
    "logo": "https://alif.academy/logo.png"
  },
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "ALIF Academy",
    "url": "https://alif.academy"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Dushanbe",
    "addressRegion": "Dushanbe",
    "addressCountry": "Tajikistan"
  },
  "email": "fakhridinkon2009@gmail.com",
  "telephone": "+992881845151",
  "birthDate": "2009-01-01",
  "gender": "Male",
  "nationality": "Tajikistani",
  "languages": ["Russian", "English", "Tajik", "Uzbek"],
  "skills": [
    "Go",
    "Python",
    "REST API",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Git",
    "Testing",
    "CI/CD",
    "Microservices",
    "System Design",
    "Database Optimization",
    "API Architecture"
  ],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Certification",
      "name": "ALIF Academy Backend Development Certification",
      "credentialLevel": "Advanced",
      "recognizedBy": {
        "@type": "Organization",
        "name": "ALIF Academy"
      }
    }
  ],
  "offers": {
    "@type": "Offer",
    "itemOffered": {
      "@type": "Service",
      "serviceType": "Backend Development Services",
      "description": "Custom backend development, API design, system architecture, and consulting services"
    },
    "areasServed": "Worldwide",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://fakhriddin.dev",
      "servicePhone": "+992881845151",
      "serviceEmail": "fakhridinkon2009@gmail.com"
    }
  },
  "seeks": {
    "@type": "Demand",
    "name": "Backend Developer Opportunities",
    "description": "Seeking challenging backend development roles and freelance projects"
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={clsx(inter.variable, jetbrainsMono.variable)}>
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  )
}
