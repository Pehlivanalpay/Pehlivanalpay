import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/LegalPage'
import { terms as d } from '@/content/editorial'
import { ogDefaults, pageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: d.title,
  description: d.intro,
  alternates: pageAlternates('/kullanim-kosullari'),
  openGraph: { ...ogDefaults, title: `${d.title} – ELIS360 NEWS`, description: d.intro, url: '/kullanim-kosullari' },
}

export default function TermsPage() {
  return <LegalPage doc={d} />
}
