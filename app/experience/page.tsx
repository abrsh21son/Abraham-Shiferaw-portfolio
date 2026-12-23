import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { ExperiencePage } from '@/components/portfolio'

export const metadata: Metadata = pageMetadata('/experience', 'Experience', 'Work experience of Abraham Shiferaw: AI Evaluation & Code Reviewer at Revolvo, AI Engineer/AI Trainer at AfterQuery Experts, Software Engineer at Efuye Gela Technology, and Full-Stack Software Engineer on the Road Traffic Control System at the Amhara Police Commission. B.Sc. Software Engineering, Bahir Dar University.')

export default function Page() {
  return <ExperiencePage />
}
