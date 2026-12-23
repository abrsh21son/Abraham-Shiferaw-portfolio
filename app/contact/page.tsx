import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { ContactPage } from '@/components/portfolio'

export const metadata: Metadata = pageMetadata('/contact', 'Contact', 'Contact Abraham Shiferaw, software engineer — email, phone, WhatsApp and LinkedIn. Open to backend, full-stack and AI engineering roles and remote projects.')

export default function Page() {
  return <ContactPage />
}
