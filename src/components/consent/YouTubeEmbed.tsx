'use client'

import { useState } from 'react'
import { LogoMark } from '@/components/ui/LogoMark'
import { saveConsent, useConsent } from '@/lib/consent'

/**
 * İzne bağlı YouTube oynatıcı. Dış medya izni yoksa YouTube'a hiçbir istek gitmez (küçük resim dahil);
 * yerine aynı boyutta markalı kutu ve "Videoyu yükle" düğmesi çizilir (CLS yok).
 */
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const consent = useConsent()
  const [once, setOnce] = useState(false)
  const allowed = once || consent?.media === true

  return (
    <div className="relative mb-8 aspect-video bg-ink">
      {allowed ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={`Video: ${title}`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        // Kutu her durumda 16:9 — izin gelince oynatıcıya geçişte sayfa kaymaz. 320 px'te (≈157 px yükseklik)
        // sığsın diye dar ekranda amblem gizli, metin kısa, ikinci seçenek metin düğmesi.
        <div className="surface-dark absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-onDark sm:gap-4 sm:p-5">
          <LogoMark size={44} className="hidden opacity-60 sm:block" />
          <p className="max-w-[440px] text-[13px] leading-[1.45] text-onDark-muted sm:text-[14px]">
            Bu video YouTube’dan yüklenir.<span className="hidden sm:inline"> Oynattığınızda YouTube (Google) cihazınızda bilgi saklayabilir.</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4">
            <button
              type="button"
              onClick={() => setOnce(true)}
              className="min-h-11 border border-accent bg-accent px-4 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-white"
            >
              Videoyu yükle
            </button>
            <button type="button" onClick={() => saveConsent(true)} className="min-h-11 text-[13px] text-white underline underline-offset-4">
              Her zaman izin ver
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
