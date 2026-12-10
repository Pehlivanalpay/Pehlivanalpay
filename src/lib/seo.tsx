import { PLACEHOLDER_HREF, site } from '@/content/site'

/**
 * Sitenin TEK kanonik adresi. metadataBase, canonical, sitemap, RSS ve JSON-LD hep bunu kullanır.
 * Ortam değişkenine bağlı değildir: yanlış bir NEXT_PUBLIC_SITE_URL kanonik adresleri bozamasın.
 */
export const SITE_URL = 'https://www.elis360news.com'
export const ORG_ID = `${SITE_URL}/#organization`

/** RSS keşif bağlantısı (<link rel="alternate" type="application/rss+xml">) — her HTML sayfasında. */
export const RSS_ALTERNATE = { 'application/rss+xml': [{ url: '/rss.xml', title: 'ELIS360 NEWS' }] }

/**
 * Sayfa düzeyi `alternates`. Next, sayfadaki alternates ile layout'takini birleştirmez, EZER — yalnızca
 * canonical verilirse RSS bağlantısı kaybolur. Sayfalar bu yardımcıyı kullanmalı.
 */
export const pageAlternates = (canonical: string) => ({ canonical, types: RSS_ALTERNATE })

/** Open Graph varsayılanları. Sayfa düzeyindeki `openGraph` layout'takini sığ birleştirir — yani ezer;
 *  sayfalar bunu yayarak (`...ogDefaults`) kullanmalı. */
export const ogDefaults = {
  type: 'website' as const,
  siteName: 'ELIS360 NEWS',
  locale: 'tr_TR',
  images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'ELIS360 NEWS — Haber • Gündem • Dosya • Video' }],
}

/**
 * JSON-LD betiği. Next belgelerinin önerdiği gibi `<` kaçırılır (XSS'e karşı).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  )
}

/** Yayın kuruluşu — her sayfada (layout). Yer tutucu sosyal adresler sameAs'e girmez. */
export function organizationLd() {
  const sameAs = [...site.social.map((s) => s.href).filter((h) => h !== PLACEHOLDER_HREF)]
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    '@id': ORG_ID,
    name: site.name,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
    email: site.email,
    description: 'Türkiye’den ve dünyadan sahadan, doğrulanmış haberler: gündem, Türkiye, İzmir ve Ege, dünya, video ve özel dosyalar.',
    slogan: site.tagline,
    areaServed: { '@type': 'Country', name: 'Türkiye' },
    knowsLanguage: ['tr'],
    publishingPrinciples: `${SITE_URL}/kunye#yayin-ilkeleri`,
    ownershipFundingInfo: `${SITE_URL}/hakkimizda#sahiplik-ve-finansman`,
    correctionsPolicy: `${SITE_URL}/duzeltme-ve-cevap`,
    verificationFactCheckingPolicy: `${SITE_URL}/kunye#yayin-ilkeleri`,
    actionableFeedbackPolicy: `${SITE_URL}/duzeltme-ve-cevap#cevap-hakki`,
    ethicsPolicy: `${SITE_URL}/kunye#yayin-ilkeleri`,
    masthead: `${SITE_URL}/kunye`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'newsroom',
      email: site.email,
      availableLanguage: ['Turkish'],
      url: `${SITE_URL}/iletisim`,
    },
    sameAs,
  }
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${SITE_URL}${t.path}` })),
  }
}
