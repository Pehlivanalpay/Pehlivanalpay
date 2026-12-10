import type { NextConfig } from 'next'
import { CORPORATE_REDIRECTS_ENABLED, CORPORATE_URL } from './src/content/corporate'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // İki kök layout (TR / EN) olduğu için eşleşmeyen adreslere ortak 404: src/app/global-not-found.tsx
  experimental: { globalNotFound: true },
  // cPanel (Passenger) için kendi kendine yeten paket: .next/standalone/server.js
  // Paketleme: npm run build:cpanel → elis360-site.zip (docs/deploy-cpanel.md)
  output: 'standalone',
  // Güvenlik başlıkları — tüm yanıtlar.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          // Betik kısıtlaması yok (Next satır içi betikleri); yalnızca çerçeveleme, form hedefi, eklenti ve base.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; form-action 'self'; object-src 'none'; base-uri 'self'" },
        ],
      },
    ]
  },
  // RSS: şartnamedeki /feed adresi de ana akışı verir (kanonik akış /rss.xml).
  async rewrites() {
    return [{ source: '/feed', destination: '/rss.xml' }]
  },
  // Yönlendirmeler — hepsi 301 (BEDA şartnamesi §2.1).
  // Alan adı düzeyindeki yönlendirmeler (http → https, elis360news.com → www) cPanel .htaccess'te yapılır;
  // burada host/www/https yönlendirmesi YOK — olursa .htaccess ile döngü (ERR_TOO_MANY_REDIRECTS) riski doğar.
  async redirects() {
    // 2026-11-28: elis360news.com haber sitesi oldu; eski ajans sayfaları kurumsal alan adına taşındı.
    const corporate: [string, string][] = [
      ['/fikserlik', '/fixer-in-turkiye'],
      ['/fixer-in-turkiye', '/fixer-in-turkiye'],
      ['/produksiyon', '/produksiyon'],
      ['/marka-pr', '/marka-pr'],
      ['/belgesel', '/belgesel'],
      ['/projeler', '/projeler'],
      ['/haberler', '/projeler'],
    ]
    // Kilit kapalıyken (src/content/corporate.ts) eski ajans adresleri dışarı yönlenmez → 404.
    const toCorporate = CORPORATE_REDIRECTS_ENABLED
      ? [
          ...corporate.map(([source, to]) => ({ source, destination: `${CORPORATE_URL}${to}`, statusCode: 301 as const })),
          { source: '/en', destination: `${CORPORATE_URL}/en`, statusCode: 301 as const },
          { source: '/en/:path*', destination: `${CORPORATE_URL}/en/:path*`, statusCode: 301 as const },
        ]
      : []
    return [
      ...toCorporate,
      // Eski haber portalı adresleri (Google dizininde) → yeni yapı. Yazılar /haber/[slug]'da kalır.
      { source: '/haber', destination: '/', statusCode: 301 as const },
      { source: '/haber/kategori', destination: '/', statusCode: 301 as const },
      { source: '/haber/kategori/:slug', destination: '/:slug', statusCode: 301 as const },
    ]
  },
  images: {
    // 50: yalnızca ağır filtrelenmiş dekoratif fotoğraflar (hero zemini, motifler) — gri ton + düşük opaklık altında fark görünmez.
    qualities: [50, 75],
    formats: ['image/avif', 'image/webp'],
    // WordPress medya kitaplığı (haber görselleri)
    remotePatterns: [{ protocol: 'https', hostname: 'cms.elis360news.com', pathname: '/wp/wp-content/uploads/**' }],
  },
}

export default nextConfig
