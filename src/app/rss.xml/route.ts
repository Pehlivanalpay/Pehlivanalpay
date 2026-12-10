import { site } from '@/content/site'
import { buildFeed } from '@/lib/rss'
import { getPosts } from '@/lib/wp/client'

export const revalidate = 300

/** Ana RSS akışı — son 30 haber (sponsorlu içerik hariç). /feed de buraya yönlenir (next.config rewrites). */
export async function GET() {
  const posts = await getPosts({ first: 30 }).catch(() => [])
  return buildFeed({ title: site.name, path: '/rss.xml', description: 'Türkiye’den ve dünyadan sahadan, doğrulanmış haberler.', posts })
}
