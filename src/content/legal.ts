/**
 * KVKK aydınlatma metni.
 * Sitenin bugün gerçekten yaptığı işlemeye göre yazıldı: iletişim formu (e-posta ile iletim),
 * bülten kaydı (WordPress), kötüye kullanım için kısa süreli IP sınırı, çerez tercihi (tarayıcıda).
 * Analitik ya da reklam çerezi yok. Diğer metin sayfaları: src/content/editorial.ts.
 * YAYIN ÖNCESİ: şirketin ticari unvanı, MERSİS/adres ve VERBİS durumu hukuk danışmanıyla eklenmeli —
 * bkz. TESLIM.md › Açık kalemler. `controller` alanı bunun için ayrıldı.
 */
import type { KunyeRow } from './kunye'

export type LegalSection = {
  title: string
  /** Bağlantı çapası (#sahiplik-ve-finansman). */
  id?: string
  paragraphs?: readonly string[]
  items?: readonly string[]
  /** Tanım listesi; `value: null` satırlar gizlenir (müşteriden bekleniyor). */ // check-placeholders: ignore
  rows?: readonly KunyeRow[]
  links?: readonly { label: string; href: string }[]
}
export type LegalDoc = { title: string; label: string; updated: string; intro: string; sections: readonly LegalSection[] }

export const UPDATED = '2026-12-10'

export const kvkk: LegalDoc = {
  label: 'Kişisel verilerin korunması',
  title: 'KVKK aydınlatma metni',
  updated: UPDATED,
  intro:
    'Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi uyarınca, elis360news.com sitesini kullanırken paylaştığınız kişisel verilerin nasıl işlendiğini açıklar.',
  sections: [
    {
      title: 'Veri sorumlusu',
      paragraphs: [
        'Kişisel verileriniz, veri sorumlusu sıfatıyla ELIS360 NEWS tarafından işlenir. Bu metinle ilgili tüm sorularınız ve başvurularınız için info@elis360news.com adresine yazabilirsiniz.',
      ],
    },
    {
      title: 'Hangi verileri işliyoruz?',
      items: [
        'Haber ihbarı ve iletişim formu: ad soyad, e-posta, varsa kurum, olayın yeri ve zamanı ile mesajınızda yazdıklarınız.',
        'WhatsApp veya e-posta ile bize ulaştığınızda: telefon numaranız, e-posta adresiniz ve mesajınızın içeriği.',
        'Bülten kaydı: e-posta adresiniz.',
        'Teknik veriler: güvenlik ve kötüye kullanımı önleme amacıyla IP adresiniz.',
      ],
    },
    {
      title: 'Hangi amaçlarla işliyoruz?',
      items: [
        'Haber ihbarlarını değerlendirmek ve doğrulamak; düzeltme ve cevap hakkı taleplerini yanıtlamak; reklam ve iş birliği taleplerine dönüş yapmak.',
        'Talep ettiğiniz bülten ve duyuruları göndermek.',
        'Sitenin güvenliğini sağlamak; spam ve otomatik gönderimleri engellemek.',
        'Yasal yükümlülüklerimizi yerine getirmek.',
      ],
    },
    {
      title: 'Hukuki sebep ve toplama yöntemi',
      paragraphs: [
        'Verileriniz, sitedeki formlar ve doğrudan iletişim kanalları aracılığıyla elektronik ortamda toplanır. İşleme; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m.5/2-c), hukuki yükümlülüğün yerine getirilmesi (m.5/2-ç) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatimiz (m.5/2-f) hukuki sebeplerine dayanır. Bülten gönderimi açık rızanıza dayanır; rızanızı her zaman geri alabilirsiniz.',
      ],
    },
    {
      title: 'Haber kaynaklarının gizliliği',
      paragraphs: [
        'Bize haber ihbarında bulunan kişilerin kimliği, kendi açık izinleri olmadan hiçbir koşulda yayımlanmaz ve üçüncü kişilerle paylaşılmaz. Gönderdiğiniz bilgi ve görüntüler yalnızca haberin doğrulanması ve hazırlanması için kullanılır.',
      ],
    },
    {
      title: 'Kimlere aktarıyoruz?',
      paragraphs: [
        'Verileriniz satılmaz ve reklam amacıyla paylaşılmaz. Yalnızca hizmeti sunabilmek için kullandığımız barındırma (hosting) ve e-posta hizmet sağlayıcılarımızla ve kanunen yetkili kamu kurumlarıyla, gerekli olduğu ölçüde paylaşılır. Yurt dışına aktarım gerekirse KVKK m.9’daki şartlara uygun olarak yapılır.',
      ],
    },
    {
      title: 'Ne kadar süre saklıyoruz?',
      paragraphs: [
        'Haber ihbarları ve iletişim talepleri, değerlendirmenin tamamlanmasından itibaren en fazla iki yıl; bülten kaydı, aboneliğinizi sonlandırana kadar saklanır. Güvenlik amaçlı IP kayıtları kısa süreli tutulur ve otomatik olarak silinir. Süresi dolan veriler silinir, yok edilir veya anonim hâle getirilir.',
      ],
    },
    {
      title: 'Çerezler',
      paragraphs: [
        'Sitede analitik, reklam veya takip çerezi kullanılmaz. Çerez tercihiniz yalnızca kendi tarayıcınızda saklanır. Haberlerdeki YouTube videoları, siz izin vermeden yüklenmez. Ayrıntılar Çerez Politikası’ndadır.',
      ],
      links: [{ label: 'Çerez politikası', href: '/cerez-politikasi' }],
    },
    {
      title: 'Haklarınız',
      paragraphs: ['KVKK m.11 uyarınca, veri sorumlusuna başvurarak:'],
      items: [
        'kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,',
        'işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,',
        'yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,',
        'eksik veya yanlış işlenmişse düzeltilmesini, şartları oluştuğunda silinmesini veya yok edilmesini isteme ve bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini talep etme,',
        'münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme,',
        'kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.',
      ],
    },
    {
      title: 'Başvuru',
      paragraphs: [
        'Başvurularınızı, kimliğinizi doğrulamamıza imkân verecek bilgilerle birlikte info@elis360news.com adresine iletebilirsiniz. Başvurunuz en geç otuz gün içinde ücretsiz olarak sonuçlandırılır.',
      ],
    },
  ],
}
