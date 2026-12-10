'use client'

import { useSyncExternalStore } from 'react'

/**
 * Servis barındaki bugünün tarihi (İstanbul): "10 ARALIK 2026 PERŞEMBE".
 *
 * İstemcide çizilir (statik sayfalarda derleme günü kalmasın). Sunucuda ve hidrasyon anında aynı
 * genişlikte boş yer tutucu çizilir; Mono yazı tipi + sabit en küçük genişlik sayesinde tarih
 * gelince satır kaymaz (CLS 0). En uzun tarih ≈ 25 karakter × 0.74em (0.6em + 0.14em harf aralığı).
 */
const fmt = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })
const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' })

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 60_000)
  return () => window.clearInterval(id)
}
// Kararlı anlık görüntü: gün değişince yeniden çizilir.
const getSnapshot = () => iso.format(new Date())
const getServerSnapshot = () => null

export function TodayDate() {
  const day = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  // "10 Aralık 2026 Perşembe" — tr-TR biçimi virgülle gelir; sade şerit için kaldırılır.
  const label = day ? fmt.format(new Date(`${day}T12:00:00+03:00`)).replace(',', '') : null
  return (
    <span className="inline-block min-w-[18.6em] uppercase text-white">
      {label ? <time dateTime={day!}>{label.toLocaleUpperCase('tr-TR')}</time> : <span aria-hidden="true">&nbsp;</span>}
    </span>
  )
}
