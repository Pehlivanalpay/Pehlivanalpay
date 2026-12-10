'use client'

import { useSyncExternalStore } from 'react'

/**
 * Çerez / dış medya tercihi (BEDA şartnamesi §3, KVKK). Tarayıcının localStorage'ında tutulur, sunucuya
 * gitmez. Sitede analitik/reklam yok; tercih bugün yalnızca dış medyayı (YouTube) yönetir.
 * İleride analitik eklenirse buraya `analytics` alanı eklenir ve sürüm (v) artırılır — eski kayıtlar
 * geçersiz sayılır, çubuk yeniden sorar.
 */
export type Consent = { v: 1; media: boolean; at: string }

const KEY = 'elis360-consent'
const EVENT = 'elis360:consent'
/** Footer'daki "Çerez tercihleri" bağlantısı bu olayla çubuğu yeniden açar. */
export const OPEN_EVENT = 'elis360:consent-open'

function read(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const c = JSON.parse(raw) as Partial<Consent>
    return c.v === 1 && typeof c.media === 'boolean' ? (c as Consent) : null
  } catch {
    return null
  }
}

export function saveConsent(media: boolean) {
  const c: Consent = { v: 1, media, at: new Date().toISOString() }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(c))
  } catch {}
  cache = JSON.stringify(c)
  window.dispatchEvent(new Event(EVENT))
}

let cache: string | null | undefined
function subscribe(cb: () => void) {
  const on = () => {
    cache = undefined
    cb()
  }
  window.addEventListener(EVENT, on)
  window.addEventListener('storage', on)
  return () => {
    window.removeEventListener(EVENT, on)
    window.removeEventListener('storage', on)
  }
}
// Kararlı anlık görüntü: JSON metni (nesne her çağrıda yeni olurdu).
function getSnapshot(): string {
  if (cache === undefined) cache = JSON.stringify(read())
  return cache ?? 'null'
}
const getServerSnapshot = () => 'pending'

/** `undefined`: henüz bilinmiyor (sunucu / hidrasyon); `null`: tercih yapılmamış; aksi hâlde tercih. */
export function useConsent(): Consent | null | undefined {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return snap === 'pending' ? undefined : (JSON.parse(snap) as Consent | null)
}
