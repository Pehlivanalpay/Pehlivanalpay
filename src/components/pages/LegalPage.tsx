import Link from 'next/link'
import { SectionLabel } from '@/components/ui/SectionLabel'
import type { LegalDoc } from '@/content/legal'

/**
 * Metin sayfaları (KVKK, çerez politikası, kullanım koşulları, hakkımızda, düzeltme ve cevap) —
 * okunabilir tek sütun (en çok ~72 karakter). Bölümler `id` ile bağlantılanabilir (#sahiplik-ve-finansman).
 * `rows`: tanım listesi; `null` değerli satır gösterilmez (müşteriden bekleniyor, check:content uyarır).
 * `children`: metnin altına sayfaya özel içerik (ör. yayımlanan düzeltmeler listesi).
 */
export function LegalPage({ doc: d, children }: { doc: LegalDoc; children?: React.ReactNode }) {
  const date = new Date(`${d.updated}T12:00:00+03:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })
  return (
    <main>
      <article aria-labelledby="yasal-baslik" className="shell py-section-sm">
        <div className="max-w-[760px]">
          <SectionLabel>{d.label}</SectionLabel>
          <h1 id="yasal-baslik" className="mb-4 font-display text-h1 font-bold">
            {d.title}
          </h1>
          <p className="mb-10 font-mono text-[12px] uppercase tracking-[0.18em] text-ink-muted">
            Son güncelleme: <time dateTime={d.updated}>{date}</time>
          </p>
          <p className="mb-12 text-[18px] leading-[1.7] text-ink-body">{d.intro}</p>
          {d.sections.map((s) => {
            const rows = s.rows?.filter((r) => r.value)
            return (
              <section key={s.title} id={s.id} className="mb-10 scroll-mt-24 border-t border-rule pt-8">
                <h2 className="mb-4 font-display text-[24px] font-bold leading-tight">{s.title}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mb-4 text-body leading-[1.75] text-ink-body">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mb-4 list-disc space-y-2.5 pl-5 text-body leading-[1.7] text-ink-body marker:text-accent">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
                {rows && rows.length > 0 && (
                  <dl className="mb-4 border-t-2 border-ink">
                    {rows.map((r) => (
                      <div key={r.label} className="grid grid-cols-1 gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-6">
                        <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">{r.label}</dt>
                        <dd className="min-w-0 text-[16px] leading-[1.65] text-ink">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {s.links && (
                  <p className="flex flex-wrap gap-x-6 gap-y-2">
                    {s.links.map((l) => (
                      <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center border-b border-accent font-medium text-ink">
                        {l.label}
                      </Link>
                    ))}
                  </p>
                )}
              </section>
            )
          })}
          {children}
        </div>
      </article>
    </main>
  )
}
