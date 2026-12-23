import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { AboutPage } from '@/components/portfolio'

export const metadata: Metadata = pageMetadata('/about', 'About', 'About Abraham Shiferaw — a software engineer in Ethiopia with a 3.84/4.00 GPA building scalable backend services, REST APIs and full-stack applications with Python, JavaScript, TypeScript and C++, plus LLM integration and model evaluation. Background, stack, interests and languages.')

export default function Page() {
  return <AboutPage />
}
