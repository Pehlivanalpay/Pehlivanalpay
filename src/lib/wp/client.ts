import 'server-only'
import { fixtureArticle, fixtureAuthors, fixturePosts } from './fixtures'
import { sanitizeArticle, toPlainText } from './sanitize'
import { isContentType, type AuthorProfile, type NewsArticle, type NewsAuthor, type NewsCategory, type NewsPost } from './types'

/**
 * WordPress (WPGraphQL) veri katmanı.
 *
 * Ortam değişkenleri:
 *   WP_URL                  https://cms.elis360news.com/wp   (yoksa örnek veri kullanılır)
 *   WP_PREVIEW_USER         önizleme için WordPress kullanıcı adı
 *   WP_PREVIEW_APP_PASSWORD o kullanıcının "Uygulama Parolası" (Profil → Uygulama Parolaları)
 *
 * Önbellek: tüm istekler `posts` etiketiyle; WordPress yayın bildirimi (/api/revalidate) bu
 * etiketi geçersiz kılar. Bildirim kaçsa bile listeler 60 sn'de bir tazelenir.
 * Hata olursa fırlatır: Next o sırada eski (son başarılı) sayfayı sunmaya devam eder —
 * WordPress geçici olarak çökse de site boş görünmez.
 */

export const WP_URL = process.env.WP_URL?.replace(/\/$/, '') || null
/**
 * Örnek veri yalnızca WordPress bağlı değilken VE geliştirme modunda (`next dev`) kullanılır.
 * Üretim derlemesinde (`next build` / `next start`, hangi sunucuda olursa olsun) WP_URL yoksa
 * yer tutucu haberler yayına girmez: listeler boş döner, haber bölümleri ve son dakika şeridi
 * kendiliğinden gizlenir. Üretim derlemesini örnek veriyle denemek için: WP_FIXTURES=1
 */
export const usingFixtures = !WP_URL && (process.env.NODE_ENV !== 'production' || process.env.WP_FIXTURES === '1')

const REVALIDATE = 60
export const POSTS_TAG = 'posts'

// date/modified: WPGraphQL'de saat dilimsiz yerel saattir — GMT sürümleri alınıp UTC'ye çevrilir (utc()).
const POST_FIELDS = /* GraphQL */ `
  databaseId slug title dateGmt modifiedGmt excerpt
  author { node { name slug } }
  categories(first: 10) { nodes { name slug } }
  featuredImage { node { sourceUrl altText mediaDetails { width height } } }
  isBreaking isExclusive isSponsored sponsorName videoUrl videoDuration contentType
`

type GqlPost = {
  databaseId: number
  slug: string
  title: string | null
  dateGmt: string
  modifiedGmt: string
  excerpt: string | null
  content?: string | null
  author: { node: { name: string; slug: string } } | null
  categories: { nodes: NewsCategory[] } | null
  featuredImage: { node: { sourceUrl: string; altText: string | null; mediaDetails: { width: number; height: number } | null } } | null
  isBreaking: boolean | null
  isExclusive: boolean | null
  isSponsored: boolean | null
  sponsorName: string | null
  videoUrl: string | null
  videoDuration: string | null
  contentType: string | null
}

async function gql<T>(query: string, variables: Record<string, unknown>, opts: { preview?: boolean; tags?: string[] } = {}): Promise<T> {
  if (!WP_URL) throw new Error('WP_URL tanımlı değil')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (opts.preview) {
    const user = process.env.WP_PREVIEW_USER
    const pass = process.env.WP_PREVIEW_APP_PASSWORD
    if (!user || !pass) throw new Error('Önizleme için WP_PREVIEW_USER / WP_PREVIEW_APP_PASSWORD gerekli')
    headers.Authorization = 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64')
  }
  const res = await fetch(`${WP_URL}/graphql`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
    ...(opts.preview ? { cache: 'no-store' as const } : { next: { revalidate: REVALIDATE, tags: [POSTS_TAG, ...(opts.tags ?? [])] } }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`WPGraphQL ${res.status}`)
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] }
  if (json.errors?.length) throw new Error('WPGraphQL: ' + json.errors.map((e) => e.message).join('; '))
  return json.data as T
}

/** WPGraphQL GMT tarihi ("2026-11-18T17:45:00") → ISO UTC ("2026-11-18T17:45:00Z") */
const utc = (s: string) => (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : `${s}Z`)

/** Kurulumdan kalan genel hesaplar gerçek yazar sayılmaz (şartname §4: "Admin" yerine gerçek muhabir). */
const GENERIC_ACCOUNTS = new Set(['admin', 'administrator', 'yonetici', 'editor', 'elis360'])
function toAuthor(a: { name: string; slug: string } | null | undefined): NewsAuthor | null {
  if (!a?.slug || !a.name || GENERIC_ACCOUNTS.has(a.slug.toLowerCase()) || GENERIC_ACCOUNTS.has(a.name.toLowerCase())) return null
  return { name: a.name, slug: a.slug }
}

function normalize(p: GqlPost): NewsPost {
  const categories = p.categories?.nodes ?? []
  const img = p.featuredImage?.node
  return {
    id: p.databaseId,
    slug: p.slug,
    title: toPlainText(p.title ?? ''),
    excerpt: toPlainText(p.excerpt ?? ''),
    date: utc(p.dateGmt),
    modified: utc(p.modifiedGmt),
    author: toAuthor(p.author?.node),
    contentType: isContentType(p.contentType) ? p.contentType : 'haber',
    category: categories[0] ?? null,
    categories,
    image: img?.sourceUrl
      ? { src: img.sourceUrl, alt: img.altText ?? '', width: img.mediaDetails?.width ?? 1600, height: img.mediaDetails?.height ?? 900 }
      : null,
    isBreaking: !!p.isBreaking,
    isExclusive: !!p.isExclusive,
    isSponsored: !!p.isSponsored,
    sponsorName: p.sponsorName,
    videoUrl: p.videoUrl,
    videoDuration: p.videoDuration,
  }
}

/* ── Sorgular ─────────────────────────────────────────────────────────────── */

type ListOpts = { first?: number; category?: string; breaking?: boolean; sponsored?: boolean }

/** Son yazılar. Sponsorlu içerik, açıkça istenmedikçe haber listelerine karışmaz. */
export async function getPosts({ first = 10, category, breaking, sponsored = false }: ListOpts = {}): Promise<NewsPost[]> {
  if (!WP_URL) {
    if (!usingFixtures) return []
    return fixturePosts
      .filter((p) => (category ? p.categories.some((c) => c.slug === category) : true))
      .filter((p) => (breaking ? p.isBreaking : true))
      .filter((p) => p.isSponsored === sponsored)
      .slice(0, first)
  }
  const where = [
    'orderby: { field: DATE, order: DESC }',
    category ? 'categoryName: $category' : '',
    breaking ? 'isBreaking: true' : '',
    `isSponsored: ${sponsored ? 'true' : 'false'}`,
  ]
    .filter(Boolean)
    .join(', ')
  const data = await gql<{ posts: { nodes: GqlPost[] } }>(
    `query Posts($first: Int!${category ? ', $category: String' : ''}) {
      posts(first: $first, where: { ${where} }) { nodes { ${POST_FIELDS} } }
    }`,
    { first, ...(category ? { category } : {}) },
  )
  return data.posts.nodes.map(normalize)
}

export async function getArticle(slug: string): Promise<NewsArticle | null> {
  if (!WP_URL) return usingFixtures ? fixtureArticle(slug) : null
  const data = await gql<{ post: GqlPost | null }>(
    `query Article($slug: ID!) { post(id: $slug, idType: SLUG) { ${POST_FIELDS} content } }`,
    { slug },
    { tags: [`post:${slug}`] },
  )
  return data.post ? { ...normalize(data.post), contentHtml: sanitizeArticle(data.post.content ?? '') } : null
}

/** Taslak önizleme — kimlik doğrulamalı, önbelleksiz. */
export async function getPreview(id: number): Promise<NewsArticle | null> {
  if (!WP_URL) return usingFixtures ? fixtureArticle(fixturePosts[0].slug) : null
  const data = await gql<{ post: GqlPost | null }>(
    `query Preview($id: ID!) { post(id: $id, idType: DATABASE_ID, asPreview: true) { ${POST_FIELDS} content } }`,
    { id },
    { preview: true },
  )
  return data.post ? { ...normalize(data.post), contentHtml: sanitizeArticle(data.post.content ?? '') } : null
}

/** Site haritaları için yayındaki (sponsorlu olmayan) yazılar, en yeniden eskiye, en çok 1000. */
export async function getAllSlugs(): Promise<{ slug: string; modified: string; date: string; title: string }[]> {
  if (!WP_URL) return []
  type Node = { slug: string; modifiedGmt: string; dateGmt: string; title: string }
  const out: { slug: string; modified: string; date: string; title: string }[] = []
  let after: string | null = null
  for (let page = 0; page < 10; page++) {
    const data: { posts: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: Node[] } } = await gql(
      `query Slugs($after: String) { posts(first: 100, after: $after, where: { orderby: { field: DATE, order: DESC }, isSponsored: false }) {
        pageInfo { hasNextPage endCursor } nodes { slug modifiedGmt dateGmt title } } }`,
      { after },
    )
    out.push(...data.posts.nodes.map((n) => ({ slug: n.slug, modified: utc(n.modifiedGmt), date: utc(n.dateGmt), title: toPlainText(n.title) })))
    if (!data.posts.pageInfo.hasNextPage) break
    after = data.posts.pageInfo.endCursor
  }
  return out
}

/** Site araması — WordPress'in yerleşik `search` filtresi. Hata olursa boş döner (arama sayfası çökmez). */
export async function searchPosts(term: string, first = 10): Promise<NewsPost[]> {
  const q = term.trim().slice(0, 100)
  if (!q) return []
  if (!WP_URL) {
    if (!usingFixtures) return []
    const n = q.toLocaleLowerCase('tr')
    return fixturePosts.filter((p) => `${p.title} ${p.excerpt}`.toLocaleLowerCase('tr').includes(n)).slice(0, first)
  }
  try {
    const data = await gql<{ posts: { nodes: GqlPost[] } }>(
      `query Search($first: Int!, $q: String!) { posts(first: $first, where: { search: $q, isSponsored: false }) { nodes { ${POST_FIELDS} } } }`,
      { first, q },
    )
    return data.posts.nodes.map(normalize)
  } catch {
    return []
  }
}

export type PostsPage = { posts: NewsPost[]; endCursor: string | null; hasNextPage: boolean }

/**
 * Sayfalı liste (kategori ve son dakika sayfaları). WPGraphQL imleç (cursor) tabanlıdır:
 * sonraki sayfa için önceki yanıtın `endCursor` değeri `after` olarak verilir.
 */
export async function getPostsPage({
  first = 24,
  category,
  breaking,
  author,
  after,
}: {
  first?: number
  category?: string
  breaking?: boolean
  /** Yazar profil sayfası: WordPress kullanıcı kısa adı (user_nicename). */
  author?: string
  after?: string | null
}): Promise<PostsPage> {
  if (!WP_URL) {
    if (!usingFixtures) return { posts: [], endCursor: null, hasNextPage: false }
    const all = fixturePosts
      .filter((p) => (category ? p.categories.some((c) => c.slug === category) : true))
      .filter((p) => (breaking ? p.isBreaking : true))
      .filter((p) => (author ? p.author?.slug === author : true))
      .filter((p) => !p.isSponsored)
    const start = after ? Number(after) || 0 : 0
    return { posts: all.slice(start, start + first), endCursor: String(start + first), hasNextPage: start + first < all.length }
  }
  const where = [
    'orderby: { field: DATE, order: DESC }',
    category ? 'categoryName: $category' : '',
    author ? 'authorName: $author' : '',
    breaking ? 'isBreaking: true' : '',
    'isSponsored: false',
  ]
    .filter(Boolean)
    .join(', ')
  const data = await gql<{ posts: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: GqlPost[] } }>(
    `query Page($first: Int!, $after: String${category ? ', $category: String' : ''}${author ? ', $author: String' : ''}) {
      posts(first: $first, after: $after, where: { ${where} }) { pageInfo { hasNextPage endCursor } nodes { ${POST_FIELDS} } }
    }`,
    { first, after: after ?? null, ...(category ? { category } : {}), ...(author ? { author } : {}) },
  )
  return { posts: data.posts.nodes.map(normalize), endCursor: data.posts.pageInfo.endCursor, hasNextPage: data.posts.pageInfo.hasNextPage }
}

/* ── Yazarlar ─────────────────────────────────────────────────────────────── */

type GqlUser = {
  name: string
  slug: string
  description: string | null
  elis360Photo: string | null
  elis360JobTitle: string | null
  elis360Expertise: string | null
}
const USER_FIELDS = 'name slug description elis360Photo elis360JobTitle elis360Expertise'

function toProfile(u: GqlUser): AuthorProfile | null {
  const a = toAuthor(u)
  if (!a) return null
  return {
    ...a,
    bio: u.description ? toPlainText(u.description) : null,
    photo: u.elis360Photo ? { src: u.elis360Photo, alt: u.name } : null,
    jobTitle: u.elis360JobTitle || null,
    expertise: u.elis360Expertise || null,
  }
}

/**
 * Yazar profili. WPGraphQL kullanıcıları yalnızca yayımlanmış yazısı varsa herkese açık döndürür —
 * yazısı olmayan hesap için profil sayfası 404 verir.
 */
export async function getAuthor(slug: string): Promise<AuthorProfile | null> {
  if (!WP_URL) return usingFixtures ? (fixtureAuthors.find((a) => a.slug === slug) ?? null) : null
  const data = await gql<{ user: GqlUser | null }>(`query Author($slug: ID!) { user(id: $slug, idType: SLUG) { ${USER_FIELDS} } }`, { slug })
  return data.user ? toProfile(data.user) : null
}

/** Site haritası için yazar kısa adları (yayımlanmış yazısı olanlar). */
export async function getAllAuthors(): Promise<NewsAuthor[]> {
  if (!WP_URL) return usingFixtures ? fixtureAuthors.map(({ name, slug }) => ({ name, slug })) : []
  const data = await gql<{ users: { nodes: GqlUser[] } }>(`query Authors { users(first: 100) { nodes { ${USER_FIELDS} } } }`, {})
  return data.users.nodes.map(toAuthor).filter((a): a is NewsAuthor => a !== null)
}
