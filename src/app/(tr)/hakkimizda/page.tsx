import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/LegalPage'
import { about as d } from '@/content/editorial'
import { ogDefaults, pageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: d.title,
  description: d.intro,
  alternates: pageAlternates('/hakkimizda'),
  openGraph: { ...ogDefaults, title: `${d.title} – ELIS360 NEWS`, description: d.intro, url: '/hakkimizda' },
}

export default function AboutPage() {
  return <LegalPage doc={d} />
}
