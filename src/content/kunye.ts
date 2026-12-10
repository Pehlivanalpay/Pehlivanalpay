/**
 * Künye ve yayın ilkeleri (/kunye).
 *
 * 5187 sayılı Basın Kanunu ve 7418 sayılı düzenleme kapsamında internet haber sitelerinin künyesinde
 * yayın sahibi, sorumlu müdür, yönetim yeri adresi ve iletişim bilgileri bulunmalıdır.
 * YAYIN ÖNCESİ: `null` olan alanlar hukuki bilgilerle doldurulmalı (TODO-CONTENT.md). Boş alanlar
 * sayfada gösterilmez; `npm run check:content` bunları listeler.
 */
export type KunyeRow = { label: string; value: string | null; href?: string }

/**
 * Sıra 5187 / 7418 sayılı düzenleme ve BEDA şartnamesi §3'teki sırayla aynıdır.
 * `null` = müşteriden bekleniyor (TODO) → sayfada gizli, `npm run check:content` uyarır.
 * `''`   = bilerek boş (ör. temsilci yoksa) → sayfada gizli, denetim uyarmaz.
 */
export const kunye: { rows: KunyeRow[] } = {
  rows: [
    { label: 'Yayın adı', value: 'ELIS360 NEWS' },
    { label: 'Yayın türü', value: 'Yaygın süreli internet haber sitesi' },
    // TODO(müşteri): gerçek kişi ise ad soyad, tüzel kişi ise ticari unvan
    { label: 'İmtiyaz sahibi', value: null },
    // Varsa (tüzel kişi adına temsilci). Yoksa boş bırakın.
    { label: 'Temsilci', value: '' },
    // TODO(müşteri)
    { label: 'Sorumlu yazı işleri müdürü', value: null },
    // TODO(müşteri): açık adres (mahalle, cadde/sokak, no, ilçe/il)
    { label: 'Yönetim yeri', value: null },
    // TODO(müşteri): +90 … biçiminde; href: 'tel:+90…' ekleyin
    { label: 'Telefon', value: null },
    { label: 'Kurumsal e-posta', value: 'info@elis360news.com', href: 'mailto:info@elis360news.com' },
    // TODO(müşteri): …@hs01.kep.tr ya da UETS adresi
    { label: 'Elektronik tebligat adresi (KEP / UETS)', value: null },
    { label: 'Haber ihbar hattı (WhatsApp)', value: '+90 543 228 89 21', href: 'https://wa.me/905432288921' },
    // TODO(müşteri): ticari unvanı sözleşme / fatura üzerindeki haliyle yazın
    { label: 'Yer sağlayıcı', value: 'Güzel Hosting' },
    // TODO(müşteri): yer sağlayıcının açık adresi
    { label: 'Yer sağlayıcı adresi', value: null },
  ],
}

export const principles = {
  intro:
    'ELIS360 NEWS, Basın Meslek İlkeleri’ni, Avrupa Basın Özgürlüğü Şartı’nı (European Charter on Freedom of the Press) ve uluslararası gazetecilik etik ilkelerini benimser. Aşağıdaki ilkeler, haber merkezimizin her gün uyduğu kurallardır.',
  items: [
    { title: 'Bağımsızlık', text: 'Haber kararlarını yalnızca yazı işlerimiz verir. Yayın sahibi, reklam verenler, sponsorlar ve destek veren kurumlar habere müdahale edemez. Sahiplik ve finansman bilgimiz Hakkımızda sayfasında açıktır.' },
    { title: 'Doğruluk', text: 'Habere konu olan bilgiyi en az iki bağımsız kaynaktan doğrularız. Doğrulayamadığımız iddiaları haber olarak sunmayız; iddia olduğunu açıkça belirtiriz.' },
    { title: 'Kaynak gizliliği', text: 'Kimliğinin gizli kalmasını isteyen haber kaynaklarının adını hiçbir koşulda açıklamayız.' },
    { title: 'Tarafsızlık ve cevap hakkı', text: 'Haberde adı geçen kişi ve kurumlara görüş bildirme imkânı tanırız. Cevap ve düzeltme talepleri iletişim formumuzdan iletilebilir.' },
    { title: 'Görüntü etiği', text: 'Görüntüleri anlamını değiştirecek biçimde düzenlemeyiz. Çocukların ve mağdurların kimliğini korur, şiddet içeren görüntüleri yalnızca kamu yararı varsa ve uyarıyla yayımlarız.' },
    { title: 'Reklam ve haber ayrımı', text: 'Sponsorlu içerikler “Sponsorlu içerik” etiketiyle, haberden açıkça ayrılarak yayımlanır ve arama motorlarında haber olarak listelenmez.' },
    { title: 'Haber ve görüş ayrımı', text: 'Her içeriğin türü (Haber, Analiz, Röportaj, Köşe yazısı) başlığın üstünde belirtilir. Analiz ve köşe yazıları yazarlarının görüşüdür; haber metinlerine görüş katmayız.' },
  ],
  corrections:
    'Yayımladığımız bir haberde hata fark edildiğinde, düzeltmeyi gecikmeden yapar ve haberin sonuna düzeltmenin ne olduğunu ve ne zaman yapıldığını not ederiz. Düzeltme talepleri için iletişim formunda “Düzeltme veya cevap hakkı” konusunu seçebilirsiniz.',
}
