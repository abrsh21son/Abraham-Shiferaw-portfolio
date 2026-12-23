import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { SkillsPage } from '@/components/portfolio'

export const metadata: Metadata = pageMetadata('/skills', 'Skills', 'Technical skills of Abraham Shiferaw: backend (Django, Node.js, Express.js, NestJS), frontend (React.js, Next.js, Nuxt 3, Tailwind CSS), AI and automation (LLM integration, RAG, model evaluation), Python, JavaScript, TypeScript, C++, PostgreSQL, Docker and CI/CD.')

export default function Page() {
  return <SkillsPage />
}
