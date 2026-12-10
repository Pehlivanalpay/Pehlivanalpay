import Link from 'next/link'
import { isoTR, newsTime } from '@/lib/format'
import { getPosts } from '@/lib/wp/client'

/**
 * Header 5. katman (46px): son dakika. Kayar (yapışkan değil), animasyon yok (tasarım kuralı: kayan yazı yok).
 * WordPress'te "Son dakika" kutusu işaretli yazı yoksa hiç çizilmez.
 * Dar ekranda yalnızca ilk başlık görünür; geniş ekranda ikinci başlık da.
 */
export async function BreakingBar() {
  let items: Awaited<ReturnType<typeof getPosts>> = []
  try {
    items = await getPosts({ first: 2, breaking: true })
  } catch {
    return null // WordPress'e ulaşılamazsa header bozulmasın
  }
  if (items.length === 0) return null
  const [first, second] = items

  return (
    <section aria-label="Son dakika şeridi" className="surface-dark glass-fx relative z-20 overflow-x-clip bg-glass">
      <div className="shell flex min-h-[46px] flex-wrap items-center gap-x-5">
        {/* Kırmızı blok her ekran genişliğinde pencerenin sol kenarına kadar uzanır (::before), yazı ise
            içerik hizasında (logo ve menüyle aynı çizgi) — 2560 px'te de kaymaz. */}
        <Link
          href="/son-dakika"
          className="relative inline-flex items-center self-stretch bg-accent pr-4 font-mono text-meta font-semibold uppercase text-white before:absolute before:inset-y-0 before:right-full before:w-[100vw] before:bg-accent before:content-['']"
        >
          Son dakika
        </Link>
        <Link href={`/haber/${first.slug}`} className="inline-flex min-h-[46px] min-w-0 flex-1 items-center gap-3 py-1.5 text-[14px] text-white lg:flex-none">
          <time dateTime={isoTR(first.date)} className="hidden font-mono text-[11px] text-onDark-glass sm:inline">
            {newsTime(first.date)}
          </time>
          {/* Dolgu dış öğede: line-clamp'li öğede dolgu olursa kesilen 3. satır dolgunun içinde görünür. */}
          <span className="line-clamp-2 min-w-0 leading-snug lg:line-clamp-1">{first.title}</span>
        </Link>
        {second && (
          <Link href={`/haber/${second.slug}`} className="hidden min-h-[46px] items-center gap-3 text-[14px] text-onDark-glass lg:inline-flex">
            <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
            {second.title}
          </Link>
        )}
      </div>
    </section>
  )
}
