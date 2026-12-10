/** Haber verisinin uygulama içi biçimi — WPGraphQL yanıtı buna dönüştürülür (client.ts → normalize). */

export type NewsImage = { src: string; alt: string; width: number; height: number }

export type NewsCategory = { name: string; slug: string }

/** Haberi yazan kişi (WordPress kullanıcısı). Profil sayfası: /yazar/[slug]. */
export type NewsAuthor = { name: string; slug: string }

/** Yazar profili — WordPress kullanıcı profili + ELIS360 alanları (eklenti: "ELIS360 — yazar profili"). */
export type AuthorProfile = NewsAuthor & {
  /** WordPress → Profil → "Biyografik bilgi". Düz metin. */
  bio: string | null
  photo: { src: string; alt: string } | null
  /** Örn. "Muhabir", "Sorumlu yazı işleri müdürü". */
  jobTitle: string | null
  /** Örn. "Göç, yerel yönetimler". */
  expertise: string | null
}

/**
 * İçerik türü (BEDA şartnamesi §4: türler görsel olarak ayrışmalı). Sponsorlu içerik ayrı bir bayraktır
 * (isSponsored) ve her türle birlikte "Sponsorlu içerik" etiketi gösterilir.
 */
export const CONTENT_TYPES = {
  haber: 'Haber',
  analiz: 'Analiz',
  roportaj: 'Röportaj',
  'kose-yazisi': 'Köşe yazısı',
} as const
export type ContentType = keyof typeof CONTENT_TYPES
export const isContentType = (v: unknown): v is ContentType => typeof v === 'string' && v in CONTENT_TYPES

export type NewsPost = {
  id: number
  slug: string
  title: string
  /** Düz metin özet (HTML'den arındırılmış). */
  excerpt: string
  /** ISO tarih (yayın). */
  date: string
  modified: string
  /** null: yazar seçilmemiş ya da kurumsal hesap (admin) — kurum adına yayımlanmış sayılır. */
  author: NewsAuthor | null
  contentType: ContentType
  category: NewsCategory | null
  categories: NewsCategory[]
  image: NewsImage | null
  isBreaking: boolean
  isExclusive: boolean
  isSponsored: boolean
  sponsorName: string | null
  videoUrl: string | null
  videoDuration: string | null
}

export type NewsArticle = NewsPost & {
  /** WordPress gövde HTML'i — render öncesi sanitize edilir (lib/wp/sanitize.ts). */
  contentHtml: string
}

/** Sitenin tanıdığı haber kategorileri — sıra kategori şeridindeki sıradır (haber.html). */
export const NEWS_CATEGORIES: NewsCategory[] = [
  { name: 'Gündem', slug: 'gundem' },
  { name: 'Türkiye', slug: 'turkiye' },
  { name: 'İzmir ve Ege', slug: 'izmir-ve-ege' },
  { name: 'Dünya', slug: 'dunya' },
  { name: 'Video', slug: 'video' },
  { name: 'Özel dosyalar', slug: 'ozel-dosyalar' },
]
