import { categoryInfo } from '@/content/news'
import { site } from '@/content/site'
import { buildFeed } from '@/lib/rss'
import { getPosts } from '@/lib/wp/client'
import { NEWS_CATEGORIES } from '@/lib/wp/types'

/** Kategori RSS akışı: /gundem/feed, /turkiye/feed … — son 30 haber. */
export const revalidate = 300
export const dynamicParams = false
export function generateStaticParams() {
  return NEWS_CATEGORIES.map((c) => ({ kategori: c.slug }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params
  const c = NEWS_CATEGORIES.find((x) => x.slug === kategori)
  if (!c) return new Response('Bulunamadı', { status: 404 })
  const posts = await getPosts({ first: 30, category: c.slug }).catch(() => [])
  return buildFeed({
    title: `${site.name} – ${c.name}`,
    path: `/${c.slug}/feed`,
    description: categoryInfo[c.slug]?.description ?? `${c.name} haberleri`,
    posts,
  })
}
