import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PostsListPage } from '@/components/news/PostsListPage'
import { site } from '@/content/site'
import { breadcrumbLd, JsonLd, ogDefaults, ORG_ID, pageAlternates, SITE_URL } from '@/lib/seo'
import { getAuthor, getPostsPage } from '@/lib/wp/client'

/**
 * Yazar profili (BEDA şartnamesi §4): fotoğraf, unvan, uzmanlık alanı, kısa biyografi ve yazarın tüm
 * haberleri (sayfalı). Veri WordPress kullanıcı profilinden gelir — ayrı panel yok.
 * NewsArticle şemasındaki author.url bu sayfayı gösterir.
 */
export const revalidate = 60

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ sonra?: string | string[] }> }

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params
  const { sonra } = await searchParams
  const a = await getAuthor(decodeURIComponent(slug))
  if (!a) return {}
  const description = a.bio ?? `${a.name}${a.jobTitle ? `, ${a.jobTitle}` : ''} — ELIS360 NEWS haberleri.`
  return {
    title: a.name,
    description,
    alternates: pageAlternates(`/yazar/${a.slug}`),
    openGraph: { ...ogDefaults, type: 'profile', title: `${a.name} – ELIS360 NEWS`, description, url: `/yazar/${a.slug}` },
    ...(sonra ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function AuthorPage({ params, searchParams }: Props) {
  const { slug } = await params
  const author = await getAuthor(decodeURIComponent(slug))
  if (!author) notFound()
  const sp = await searchParams
  const after = (Array.isArray(sp.sonra) ? sp.sonra[0] : sp.sonra)?.slice(0, 200) || null
  const page = await getPostsPage({ first: 24, author: author.slug, after })
  const url = `${SITE_URL}/yazar/${author.slug}`

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url,
          mainEntity: {
            '@type': 'Person',
            '@id': `${url}#kisi`,
            name: author.name,
            url,
            ...(author.bio ? { description: author.bio } : {}),
            ...(author.photo ? { image: author.photo.src } : {}),
            ...(author.jobTitle ? { jobTitle: author.jobTitle } : {}),
            ...(author.expertise ? { knowsAbout: author.expertise } : {}),
            worksFor: { '@type': 'NewsMediaOrganization', '@id': ORG_ID, name: site.name },
          },
        }}
      />
      <JsonLd data={breadcrumbLd([{ name: 'Ana sayfa', path: '/' }, { name: author.name, path: `/yazar/${author.slug}` }])} />
      <PostsListPage
        label={author.jobTitle ?? 'Yazar'}
        title={author.name}
        page={page}
        basePath={`/yazar/${author.slug}`}
        isFirst={!after}
        showLead={false}
        emptyText="Bu yazarın henüz yayımlanmış haberi yok."
        aside={
          <div className="mt-2 flex max-w-[720px] flex-col gap-6 sm:flex-row sm:items-start">
            {author.photo && (
              <Image
                src={author.photo.src}
                alt={author.photo.alt}
                width={128}
                height={128}
                sizes="128px"
                className="h-32 w-32 flex-none object-cover grayscale"
              />
            )}
            <div className="min-w-0">
              {author.bio && <p className="mb-4 text-[17px] leading-[1.7] text-ink-body">{author.bio}</p>}
              {author.expertise && (
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                  Uzmanlık alanı: <span className="text-ink">{author.expertise}</span>
                </p>
              )}
            </div>
          </div>
        }
      />
    </>
  )
}
