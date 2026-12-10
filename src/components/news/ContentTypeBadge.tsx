import { CONTENT_TYPES, type NewsPost } from '@/lib/wp/types'

/**
 * İçerik türü rozeti (BEDA şartnamesi §4): Haber, Analiz, Röportaj, Köşe yazısı, Sponsorlu içerik.
 * Kategori etiketinden (dolu koyu kutu) ayrışsın diye çerçeveli. Görüş içerikleri (Analiz, Köşe yazısı)
 * vurgu renginde — okur haberle görüşü bir bakışta ayırsın. Sponsorlu içerik kesik çizgili ve her zaman görünür.
 *
 * `always`: haber sayfasında "Haber" türü de yazılır; kartlarda yalnızca haber dışı türler gösterilir.
 */
export function ContentTypeBadge({ post, always = false, tone = 'light' }: { post: NewsPost; always?: boolean; tone?: 'light' | 'dark' }) {
  const base = 'inline-block whitespace-nowrap border-[1.5px] px-2.5 py-[4px] font-mono text-meta-xs font-semibold uppercase leading-none'
  if (post.isSponsored) {
    return <span className={`${base} border-dashed ${tone === 'dark' ? 'border-white/70 text-white' : 'border-ink text-ink'}`}>Sponsorlu içerik</span>
  }
  if (post.contentType === 'haber' && !always) return null
  const opinion = post.contentType === 'analiz' || post.contentType === 'kose-yazisi'
  const color = opinion
    ? tone === 'dark'
      ? 'border-accent-light text-accent-light'
      : 'border-accent text-accent'
    : tone === 'dark'
      ? 'border-white/70 text-white'
      : 'border-ink text-ink'
  return <span className={`${base} ${color}`}>{CONTENT_TYPES[post.contentType]}</span>
}
