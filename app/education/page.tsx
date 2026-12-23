import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { EducationPage } from '@/components/portfolio'

export const metadata: Metadata = pageMetadata('/education', 'Education', 'Education of Abraham Shiferaw: B.Sc. Software Engineering at Bahir Dar University with a 3.84/4.00 GPA, Data Science and AI Fundamentals with the Matsuo-Iwasawa Laboratory at the University of Tokyo, and Foundations of Artificial Intelligence with YEEAP — Florida University Southeast / Placid Solutions.')

export default function Page() {
  return <EducationPage />
}
