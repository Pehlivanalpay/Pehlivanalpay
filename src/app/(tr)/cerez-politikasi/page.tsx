import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/LegalPage'
import { cookies as d } from '@/content/editorial'
import { ogDefaults, pageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: d.title,
  description: d.intro,
  alternates: pageAlternates('/cerez-politikasi'),
  openGraph: { ...ogDefaults, title: `${d.title} – ELIS360 NEWS`, description: d.intro, url: '/cerez-politikasi' },
}

export default function CookiePolicyPage() {
  return <LegalPage doc={d} />
}
