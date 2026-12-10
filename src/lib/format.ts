const TZ = 'Europe/Istanbul'
const hm = new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })
const short = new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, day: 'numeric', month: 'short' })
const long = new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

/** Kart/şerit zamanı: bugünse "20:45", değilse "17 Kas" (İstanbul saatine göre). */
export function newsTime(iso: string, now = new Date()): string {
  const d = new Date(iso)
  return dayKey.format(d) === dayKey.format(now) ? hm.format(d) : short.format(d)
}

/** Yazı sayfası: "18 Kasım 2026 20:45" */
export function newsDateLong(iso: string): string {
  return long.format(new Date(iso)).replace(',', '')
}

const isoParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

/**
 * İstanbul saatiyle, saat dilimli ISO 8601: "2026-11-18T20:45:00+03:00".
 * Şema (datePublished/dateModified), <time dateTime>, Open Graph ve Google News site haritası BUNU kullanır;
 * böylece sayfadaki tarih damgası ile yapısal veri birebir aynı anı gösterir (şartname §2.4, §2.6).
 */
export function isoTR(iso: string): string {
  const d = new Date(iso)
  const p = Object.fromEntries(isoParts.formatToParts(d).map((x) => [x.type, x.value]))
  // Yerel saatin UTC'den farkı (Türkiye 2016'dan beri sabit +03:00; yine de hesaplanır).
  const local = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second)
  const offMin = Math.round((local - Math.floor(d.getTime() / 1000) * 1000) / 60000)
  const sign = offMin >= 0 ? '+' : '-'
  const abs = Math.abs(offMin)
  const off = `${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${off}`
}

/** Haber güncellenmiş sayılır mı? Yayımlama anındaki kayıtlar (≤ 60 sn) güncelleme sayılmaz. */
export function wasUpdated(published: string, modified: string): boolean {
  return new Date(modified).getTime() - new Date(published).getTime() > 60_000
}
