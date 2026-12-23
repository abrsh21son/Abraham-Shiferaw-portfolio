import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { ProjectsPage } from '@/components/portfolio'

export const metadata: Metadata = pageMetadata('/projects', 'Projects', 'Projects by Abraham Shiferaw: Road Traffic Control System (RTCS), BrainBiteLMS, GreenPill LMS, TextShield API, Dev-genie, MAS Gebeya, Nailwing and the National ID Processor System — backend APIs, AI platforms, automation and mobile apps.')

export default function Page() {
  return <ProjectsPage />
}
