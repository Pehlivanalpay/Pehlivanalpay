import { site } from '@/content/site'
import { SITE_URL } from '@/lib/seo'
import type { NewsPost } from '@/lib/wp/types'
import { CONTENT_TYPES } from '@/lib/wp/types'

/**
 * RSS 2.0 akışı (BEDA şartnamesi §2.5): UTF-8, benzersiz guid, RFC 822 pubDate, dc:creator (yazar),
 * temiz özet, media:content (görsel), atom:link self + WebSub hub.
 * Ana akış: /rss.xml (ve /feed). Kategori akışları: /[kategori]/feed.
 */

/** WebSub (PubSubHubbub) merkezi — yeni haber yayımlanınca /api/revalidate buraya bildirir. */
export const WEBSUB_HUB = 'https://pubsubhubbub.appspot.com/'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

function imageType(src: string): string {
  const ext = /\.(jpe?g|png|webp|gif|avif)(?:\?|$)/i.exec(src)?.[1]?.toLowerCase()
  return ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'gif' ? 'image/gif' : ext === 'avif' ? 'image/avif' : 'image/jpeg'
}

export function buildFeed({ title, path, description, posts }: { title: string; path: string; description: string; posts: NewsPost[] }): Response {
  const self = `${SITE_URL}${path}`
  const lastBuild = posts[0] ? new Date(posts[0].modified).toUTCString() : new Date().toUTCString()
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/haber/${p.slug}`
      const lines = [
        `    <title>${esc(p.title)}</title>`,
        `    <link>${esc(url)}</link>`,
        `    <guid isPermaLink="true">${esc(url)}</guid>`,
        `    <pubDate>${new Date(p.date).toUTCString()}</pubDate>`,
        `    <dc:creator>${esc(p.author?.name ?? site.name)}</dc:creator>`,
        ...(p.category ? [`    <category>${esc(p.category.name)}</category>`] : []),
        ...(p.contentType !== 'haber' ? [`    <category>${esc(CONTENT_TYPES[p.contentType])}</category>`] : []),
        ...(p.excerpt ? [`    <description>${esc(p.excerpt)}</description>`] : []),
        ...(p.image
          ? [
              `    <media:content url="${esc(new URL(p.image.src, SITE_URL).href)}" medium="image" type="${imageType(p.image.src)}" width="${p.image.width}" height="${p.image.height}">`,
              ...(p.image.alt ? [`      <media:description type="plain">${esc(p.image.alt)}</media:description>`] : []),
              `    </media:content>`,
            ]
          : []),
      ]
      return `  <item>\n${lines.join('\n')}\n  </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
  <title>${esc(title)}</title>
  <link>${SITE_URL}/</link>
  <description>${esc(description)}</description>
  <language>tr</language>
  <lastBuildDate>${lastBuild}</lastBuildDate>
  <image><url>${SITE_URL}/logo.png</url><title>${esc(title)}</title><link>${SITE_URL}/</link></image>
  <atom:link href="${esc(self)}" rel="self" type="application/rss+xml"/>
  <atom:link href="${WEBSUB_HUB}" rel="hub"/>
${items}
</channel>
</rss>
`
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      // WebSub keşfi HTTP başlığıyla da (bazı okuyucular yalnızca buna bakar)
      Link: `<${WEBSUB_HUB}>; rel="hub", <${self}>; rel="self"`,
    },
  })
}

/** Yeni/güncellenen haber sonrası WebSub merkezine "akış değişti" bildirimi. Hata yutulur. */
export async function pingWebSub(feedPaths: string[]): Promise<void> {
  await Promise.all(
    feedPaths.map((p) =>
      fetch(WEBSUB_HUB, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'hub.mode': 'publish', 'hub.url': `${SITE_URL}${p}` }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => undefined),
    ),
  )
}
