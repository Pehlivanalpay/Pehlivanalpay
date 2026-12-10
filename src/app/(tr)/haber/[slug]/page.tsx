import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleView } from '@/components/news/ArticleView'
import { JsonLd, ogDefaults, ORG_ID, pageAlternates, SITE_URL } from '@/lib/seo'
import { site } from '@/content/site'
import { isoTR } from '@/lib/format'
import { getArticle, getPosts } from '@/lib/wp/client'
import { CONTENT_TYPES } from '@/lib/wp/types'

/** Yazılar ilk ziyarette üretilir ve önbelleğe alınır; WordPress yayın bildirimi anında tazeler. */
export const revalidate = 60
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getArticle(decodeURIComponent(slug))
  if (!post) return {}
  const url = `/haber/${post.slug}`
  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: pageAlternates(url),
    openGraph: {
      ...ogDefaults,
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: isoTR(post.date),
      modifiedTime: isoTR(post.modified),
      section: post.category?.name,
      ...(post.author ? { authors: [`${SITE_URL}/yazar/${post.author.slug}`] } : {}),
      ...(post.image ? { images: [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }] } : {}),
    },
    // Sponsorlu içerik arama motorlarında haber olarak sıralanmasın
    ...(post.isSponsored ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const [post, latest] = await Promise.all([getArticle(decodeURIComponent(slug)), getPosts({ first: 6 })])
  if (!post) notFound()

  const url = `${SITE_URL}/haber/${post.slug}`
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': post.isSponsored ? 'Article' : 'NewsArticle',
          '@id': url,
          mainEntityOfPage: url,
          url,
          headline: post.title.slice(0, 110),
          description: post.excerpt || undefined,
          datePublished: isoTR(post.date),
          dateModified: isoTR(post.modified),
          articleSection: post.category?.name,
          inLanguage: 'tr',
          ...(post.image ? { image: [post.image.src] } : {}),
          // Yazar: ad soyad + profil sayfası (şartname §2.6). Yazar yoksa kurum adına yayımlanmıştır.
          author: post.author
            ? [{ '@type': 'Person', name: post.author.name, url: `${SITE_URL}/yazar/${post.author.slug}` }]
            : [{ '@type': 'NewsMediaOrganization', '@id': ORG_ID, name: site.name, url: SITE_URL }],
          genre: CONTENT_TYPES[post.contentType],
          // Yayıncı satır içinde tam nesne: Rich Results testi @id başvurusunu başka betikten çözmeyebilir.
          publisher: { '@type': 'NewsMediaOrganization', '@id': ORG_ID, name: site.name, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 } },
          ...(post.isSponsored && post.sponsorName ? { sponsor: { '@type': 'Organization', name: post.sponsorName } } : {}),
        }}
      />
      <ArticleView post={post} latest={latest} />
    </>
  )
}
