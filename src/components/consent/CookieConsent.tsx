'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { OPEN_EVENT, saveConsent, useConsent } from '@/lib/consent'

/**
 * Çerez onay çubuğu — ekranın altında, içeriği kapatmayan ince şerit (şartname §2.2: tam ekran pop-up yok).
 * Tercih yapılmamışsa ya da footer'dan "Çerez tercihleri" açılırsa görünür. Konumu sabit (fixed) olduğu
 * için açılıp kapanırken sayfa kaymaz (CLS yok). "Yalnızca zorunlu" ve "Tümünü kabul et" eşit ağırlıkta.
 */
export function CookieConsent() {
  const consent = useConsent()
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const open = () => setReopened(true)
    window.addEventListener(OPEN_EVENT, open)
    return () => window.removeEventListener(OPEN_EVENT, open)
  }, [])

  if (consent === undefined) return null
  if (consent !== null && !reopened) return null

  const choose = (media: boolean) => {
    saveConsent(media)
    setReopened(false)
  }

  return (
    <section
      aria-labelledby="cerez-baslik"
      className="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-accent bg-ink text-onDark shadow-[0_-8px_24px_rgba(7,17,31,.25)]"
    >
      {/* Dar ekranda ekranın en çok ~¼'ü: kısa metin, düğmeler yan yana */}
      <div className="shell flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-4">
        <div className="min-w-0 text-[13px] leading-[1.5] lg:text-[14px]">
          <h2 id="cerez-baslik" className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            Çerez tercihi
          </h2>
          <p className="text-onDark-muted">
            Analitik ya da reklam çerezi kullanmıyoruz. YouTube videoları yalnızca izninizle yüklenir.{' '}
            <Link href="/cerez-politikasi" className="border-b border-accent-light text-white">
              Çerez politikası
            </Link>
          </p>
        </div>
        <div className="grid flex-none grid-cols-2 gap-2 lg:flex lg:gap-2.5">
          <button
            type="button"
            onClick={() => choose(false)}
            className="min-h-11 border border-white/40 px-3 font-mono text-[11px] font-semibold uppercase leading-tight tracking-[0.1em] text-white hover:border-white lg:px-4 lg:text-[12px] lg:tracking-[0.14em]"
          >
            Yalnızca zorunlu
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="min-h-11 border border-accent bg-accent px-3 font-mono text-[11px] font-semibold uppercase leading-tight tracking-[0.1em] text-white hover:bg-accent/90 lg:px-4 lg:text-[12px] lg:tracking-[0.14em]"
          >
            Tümünü kabul et
          </button>
        </div>
      </div>
    </section>
  )
}

/** Footer bağlantısı: çubuğu yeniden açar. */
export function ConsentSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Çerez tercihleri
    </button>
  )
}
