import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/pages/LegalPage'
import { corrections as d, CORRECTIONS_CATEGORY } from '@/content/editorial'
import { isoTR, newsDateLong } from '@/lib/format'
import { ogDefaults, pageAlternates } from '@/lib/seo'
import { getPosts } from '@/lib/wp/client'

/** Düzeltme ve cevap (tekzip): prosedür + WordPress'te "Düzeltme ve cevap" kategorisinde yayımlananlar. */
export const revalidate = 60

export const metadata: Metadata = {
  title: d.title,
  description: d.intro,
  alternates: pageAlternates('/duzeltme-ve-cevap'),
  openGraph: { ...ogDefaults, title: `${d.title} – ELIS360 NEWS`, description: d.intro, url: '/duzeltme-ve-cevap' },
}

export default async function CorrectionsPage() {
  const posts = await getPosts({ first: 50, category: CORRECTIONS_CATEGORY }).catch(() => [])
  return (
    <LegalPage doc={d}>
      <section id="yayimlananlar" aria-labelledby="yayimlananlar-baslik" className="scroll-mt-24 border-t border-rule pt-8">
        <h2 id="yayimlananlar-baslik" className="mb-4 font-display text-[24px] font-bold leading-tight">
          Yayımlanan düzeltme ve cevaplar
        </h2>
        {posts.length === 0 ? (
          <p className="text-body leading-[1.75] text-ink-body">Henüz yayımlanmış bir düzeltme ya da cevap metni yok.</p>
        ) : (
          <ul className="border-t-2 border-ink">
            {posts.map((p) => (
              <li key={p.id} className="border-b border-rule py-4">
                <time dateTime={isoTR(p.date)} className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                  {newsDateLong(p.date)}
                </time>
                <Link href={`/haber/${p.slug}`} className="text-[17px] font-medium leading-snug text-ink underline-offset-4 hover:underline">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </LegalPage>
  )
}
