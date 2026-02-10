import { ContactForm } from '@/app/components/contact-form'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | Fakhriddin Portfolio',
  description: 'Get in touch with Fakhriddin for backend development projects, collaborations, or opportunities.',
  openGraph: {
    title: 'Contact Fakhriddin | Backend Developer',
    description: 'Reach out for backend development projects, collaborations, or opportunities.',
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="container mx-auto px-4 py-24">
        <ContactForm />
      </div>
    </div>
  )
}
