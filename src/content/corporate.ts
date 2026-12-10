/**
 * Kurumsal (ajans) site — eski /fikserlik, /produksiyon, /marka-pr, /belgesel, /projeler, /haberler ve /en/*
 * adresleri bu alan adına 301 ile yönlenir (next.config.ts).
 *
 * Haber sitesinin menüsünde, footer'ında ve şemasında bu adrese bağlantı VERİLMEZ (BEDA: editoryal bağımsızlık).
 */

/** TODO(müşteri): Kurumsal alan adı kesinleşince yalnızca bu satırı değiştirin. */
export const CORPORATE_URL = 'https://www.elis360medya.com'

/**
 * Güvenlik kilidi. `false` iken eski ajans adresleri dışarıya yönlenmez (haber sitesinde karşılıkları
 * olmadığı için 404 verir) — haber portalı, kurumsal site hazır olmadan da yayına alınabilir.
 * Kurumsal site CORPORATE_URL'de canlıya çıkınca `true` yapın ve yeniden derleyin (redirect'ler derleme
 * anında okunur).
 */
export const CORPORATE_REDIRECTS_ENABLED = false
