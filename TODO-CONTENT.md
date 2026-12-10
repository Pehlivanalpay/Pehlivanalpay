# TODO-CONTENT — açık içerik kalemleri (haber sitesi)

Güncel durum: 2026-11-28. Teslim belgesi: `TESLIM.md`.
Yayın denetimi: `npm run check:content` (yer tutucu ya da boş künye alanı bulursa çıkış kodu 1).

Durum: ☐ bekliyor · ☑ tamam

## Yayından önce zorunlu

| # | İçerik | Nerede | Not |
|---|---|---|---|
| ☐ | **Künye (5187):** imtiyaz sahibi, sorumlu yazı işleri müdürü, yönetim yeri açık adresi, telefon, KEP/UETS adresi, yer sağlayıcının unvanı ve açık adresi (temsilci varsa) | `src/content/kunye.ts` | `TODO(müşteri)` satırları. Boş (`null`) alanlar sayfada gösterilmez ama denetim uyarır. |
| ☐ | KVKK metni hukuki kontrolü | `src/content/legal.ts` | Ticari unvan, MERSİS, adres, VERBİS durumu. |
| ☐ | WordPress bağlantısı (`WP_URL`) ve ilk haberler | `wordpress/README.md` | Bağlanana kadar ana sayfa "yayın akışı çok yakında" gösterir. |
| ☐ | SMTP (haber ihbarı formu) | `docs/deploy-cpanel.md` § 6 | |

| ☐ | Kurumsal alan adı + yönlendirme kilidi | `src/content/corporate.ts` | `CORPORATE_URL` (şu an www.elis360medya.com varsayılıyor). Kurumsal site canlıya çıkınca `CORPORATE_REDIRECTS_ENABLED = true` → eski ajans adresleri oraya 301. Kapalıyken bu adresler 404. |

| ☐ | **Sahiplik ve finansman** (BEDA): yayın sahibi ve ortaklık yapısı, gelir kaynakları, hibe/destekler, ilişkili kuruluşlar | `src/content/editorial.ts` → `about` | `TODO(müşteri)` satırları. İlişkili kuruluşlar (ör. kurumsal ajans) açıkça yazılmalı — çıkar çatışması değerlendirmesi. |
| ☐ | Editoryal ve yasal metinlerin onayı: Hakkımızda, Düzeltme ve cevap, Çerez politikası, Kullanım koşulları, KVKK | `src/content/editorial.ts`, `legal.ts` | Taslak metinler; müşteri ve hukuk danışmanı okumalı. |
| ☐ | Muhabir hesapları ve profilleri (ad soyad, biyografi, unvan, uzmanlık, fotoğraf) | WordPress → Kullanıcılar | `wordpress/README.md` § 5. "admin" ile yayımlanan haber "ELIS360 NEWS" imzası alır. |
| ☐ | WordPress eklentisi 1.2.0 yükle + "Düzeltme ve cevap" kategorisi | WordPress | Eklentiyi "Mevcut olanı değiştir" ile yükleyince etkinleştirme adımı çalışmaz: kategoriyi elle açın (ad: Düzeltme ve cevap, kısa ad: `duzeltme-ve-cevap`). |

## Sonra

| # | İçerik | Nerede |
|---|---|---|
| ☐ | Sosyal hesap adresleri (girilmedikçe otomatik gizli) | `src/content/site.ts` → `site.social` |
| ☐ | Reklam / sponsor (verilmedikçe hiçbir şey çizilmez) | `src/components/SiteChrome.tsx` → `<AdSlot>`, ana sayfa billboard |
| ☐ | Google News Publisher Center, Search Console | — |
| ☐ | Yeni kategori gerekirse (ör. Ekonomi, Spor) | TESLIM.md § 3 |

## Tamamlananlar (2026-11-28)

| ☑ | Kalem |
|---|---|
| ☑ | elis360news.com → haber sitesi; kurumsal site `elis360medya-kurumsal` dalında korunuyor (elis360medya.com) |
| ☑ | Kurumsal ve `/en` adresleri elis360medya.com'a 308 |
| ☑ | Haber ana sayfası, 6 kategori sayfası, son dakika, künye + yayın ilkeleri, RSS, haber ihbarı formu |
| ☑ | Son dakika şeridi (WordPress'ten, animasyonsuz), paylaşım bağlantıları, görselsiz haber için markalı kutu |
| ☑ | NewsMediaOrganization şeması, yeni paylaşım görseli, KVKK haber sitesine göre güncel |
| ☑ | WordPress eklentisi 1.1.0 (kategori adresleri) |
