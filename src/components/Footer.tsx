import Link from 'next/link'
import { ConsentSettingsButton } from '@/components/consent/CookieConsent'
import { LogoMark } from '@/components/ui/LogoMark'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import { footer, site } from '@/content/site'
import { route, type Locale } from '@/i18n/config'
import { ui } from '@/i18n/ui'
import { prefetchFor } from '@/lib/routes'

const colTitle = 'mb-[18px] font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-onDark-glass'

export function Footer({ locale = 'tr' }: { locale?: Locale }) {
  const t = ui(locale).footer
  return (
    <footer className="surface-dark bg-ink text-onDark">
      <div className="shell pt-14">
        <div className="grid grid-cols-1 gap-y-10 pb-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-3.5 flex items-center gap-[9px]">
              <LogoMark size={30} className="mr-1 flex-none" />
              <span className="font-display text-[21px] font-bold tracking-[0.14em] text-white">
                ELIS<span className="text-accent-light">360</span>
              </span>
              <span className="font-mono text-[12px] font-medium tracking-[0.3em] text-onDark-muted">NEWS</span>
            </p>
            <p className="max-w-[340px] text-[15px] font-light leading-[1.7] text-onDark-muted">{footer.tagline}</p>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.key} aria-label={col.key === 'services' ? t.servicesAria : t.companyAria} className={`min-w-0 ${col.span}`}>
              <p className={colTitle}>{col.key === 'services' ? t.services : t.company}</p>
              <ul className="flex flex-col gap-[3px] text-[15px] font-light">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {/^https?:/.test(l.href) ? (
                      <a href={l.href} className="inline-block py-1">
                        {l.label}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : (
                      <Link href={l.href} prefetch={prefetchFor(l.href)} className="inline-block py-1">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="min-w-0 lg:col-span-2">
            <p className={colTitle}>{t.contact}</p>
            <a href={`mailto:${site.email}`} className="break-all border-b border-accent-light pb-0.5 font-mono text-[13px] leading-[1.6] text-white">
              {site.email}
            </a>
            {site.whatsapp && (
              <p className="mt-4 font-mono text-[13px] text-white">
                <span className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-onDark-glass">WhatsApp</span>
                <WhatsAppLink locale={locale} className="border-b border-accent-light pb-0.5" />
              </p>
            )}
          </div>
        </div>

        {/* max-lg:pb-24: mobilde sabit WhatsApp düğmesi son satırı örtmesin */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5 border-t border-rule-dark py-5 max-lg:pb-24 font-mono text-[11px] uppercase tracking-[0.16em] text-onDark-glass">
          <div className="flex flex-wrap items-center gap-x-5">
            <span>{footer.bottom.copyright}</span>
            {/* Yasal bağlantılar: dokunma alanı en az 44 px (şartname §2.2) */}
            <nav aria-label="Yasal">
              <ul className="flex flex-wrap items-center gap-x-5">
                {[
                  { href: route('privacy', locale), label: t.privacy },
                  { href: '/cerez-politikasi', label: 'Çerez politikası' },
                  { href: '/kullanim-kosullari', label: 'Kullanım koşulları' },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <ConsentSettingsButton className="inline-flex min-h-11 items-center uppercase tracking-[0.16em] underline-offset-4 hover:underline" />
                </li>
              </ul>
            </nav>
          </div>
          <span className="flex flex-wrap gap-x-[26px] gap-y-2">
            {footer.bottom.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </span>
          <span lang="en" className="tracking-[0.08em]">
            <span className="text-onDark">{footer.bottom.motto[0]}</span> {footer.bottom.motto[1]}
          </span>
        </div>
      </div>
    </footer>
  )
}
