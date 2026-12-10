/**
 * Editoryal şeffaflık ve yasal metin sayfaları (BEDA şartnamesi §3–§4):
 *   /hakkimizda          Hakkımızda, editoryal bağımsızlık, sahiplik ve finansman
 *   /duzeltme-ve-cevap   Düzeltme ve cevap (tekzip) prosedürü + yayımlanan düzeltmeler
 *   /cerez-politikasi    Çerez politikası (sitenin gerçekten kullandıklarıyla)
 *   /kullanim-kosullari  Kullanım koşulları
 * Yayın ilkeleri ve düzeltme politikası özeti: src/content/kunye.ts (/kunye#yayin-ilkeleri).
 *
 * YAYIN ÖNCESİ:
 * - `value: null` satırları müşteriden gelecek bilgilerdir (TODO(müşteri)). Boşken sayfada gösterilmez; // check-placeholders: ignore
 *   `npm run check:content` listeler.
 * - Tüm metinler müşteri ve hukuk danışmanı tarafından okunup onaylanmalı (TODO-CONTENT.md).
 */
import { UPDATED, type LegalDoc } from './legal'

export const about: LegalDoc = {
  label: 'Kurumsal',
  title: 'Hakkımızda',
  updated: UPDATED,
  intro:
    'ELIS360 NEWS, Türkiye’den ve dünyadan sahadan, doğrulanmış haberler yayımlayan bağımsız bir internet haber sitesidir. Gündem, Türkiye, İzmir ve Ege, dünya, video ve özel dosyalar başlıkları altında; kendi muhabirlerimizin ve kameramanlarımızın sahadan topladığı bilgi ve görüntülerle çalışırız.',
  sections: [
    {
      title: 'Editoryal bağımsızlık beyanı',
      id: 'bagimsizlik',
      paragraphs: [
        'Hangi haberin yayımlanacağına, nasıl yazılacağına ve ne zaman yayımlanacağına yalnızca yazı işlerimiz karar verir. Yayın sahibi, reklam verenler, sponsorlar, destek veren kurumlar ya da iş ortakları haber içeriğine müdahale edemez; yayımlanmadan önce haber göremez, değiştiremez veya onaylayamaz.',
        'Reklam ve sponsorlu içerikler “Sponsorlu içerik” etiketiyle, haberden açıkça ayrılarak yayımlanır ve ticari ilişkiler haber kararlarını etkilemez. Yayın sahibimizin ya da ilişkili bir kuruluşun taraf olduğu bir konuyu haberleştirdiğimizde bu ilişkiyi haberin içinde açıkça belirtiriz.',
        'Avrupa Basın Özgürlüğü Şartı’nı (European Charter on Freedom of the Press) ve Basın Meslek İlkeleri’ni benimseriz: basın özgürlüğü, kaynakların korunması, bilgiye erişim hakkı ve gazetecinin baskı altında kalmadan çalışabilmesi yayın politikamızın temelidir.',
      ],
      links: [
        { label: 'Yayın ilkelerimiz', href: '/kunye#yayin-ilkeleri' },
        { label: 'Düzeltme ve cevap', href: '/duzeltme-ve-cevap' },
      ],
    },
    {
      title: 'Sahiplik ve finansman şeffaflığı',
      id: 'sahiplik-ve-finansman',
      paragraphs: [
        'Okurlarımızın, haberlerimizi kimin yayımladığını ve yayıncılığımızın nasıl finanse edildiğini bilme hakkı vardır. Sahiplik yapımızı ve gelir kaynaklarımızı aşağıda açıklıyor, değiştiğinde bu sayfayı güncelliyoruz.',
      ],
      rows: [
        // TODO(müşteri): gerçek kişi(ler) ya da şirket unvanı ve pay oranları
        { label: 'Yayın sahibi ve ortaklık yapısı', value: null },
        // TODO(müşteri): ör. reklam, sponsorlu içerik, hibe, okur desteği — yaklaşık oranlarla
        { label: 'Gelir kaynakları', value: null },
        // TODO(müşteri): alınan hibe/destekler (kurum, program, dönem). Yoksa "Bulunmuyor" yazın.
        { label: 'Hibe ve kurumsal destekler', value: null },
        // TODO(müşteri): yayın sahibinin ilişkili olduğu şirketler (ör. prodüksiyon / iletişim ajansı) ve
        // bu ilişkinin haberden nasıl ayrıldığı. BEDA değerlendirmesinde çıkar çatışması açısından önemlidir.
        { label: 'İlişkili kuruluşlar', value: null },
        {
          label: 'Reklam ve sponsorluk',
          value: 'Reklamlar ve sponsorlu içerikler açıkça etiketlenir; reklam verenler haber içeriğini etkileyemez. Sponsorlu içerikler arama motorlarında haber olarak listelenmez.',
        },
      ],
    },
    {
      title: 'Yazı işleri',
      paragraphs: [
        'Haberlerimizi kendi adlarıyla imzalayan muhabir ve editörlerimiz, haber sayfalarındaki imzaya tıklanarak açılan profil sayfalarında tanıtılır. Yayından hukuken sorumlu kişiler künyede yer alır.',
      ],
      links: [
        { label: 'Künye', href: '/kunye' },
        { label: 'Bize ulaşın', href: '/iletisim' },
      ],
    },
  ],
}

export const corrections: LegalDoc = {
  label: 'Yayın ilkeleri',
  title: 'Düzeltme ve cevap',
  updated: UPDATED,
  intro:
    'Hata yapmamak için çalışırız; yaptığımızda bunu açıkça kabul eder ve düzeltiriz. Bu sayfa, yayımladığımız bir haberde hata fark ettiğinizde ya da hakkınızda yayımlanan bir haber nedeniyle cevap ve düzeltme hakkınızı kullanmak istediğinizde izlenecek yolu açıklar.',
  sections: [
    {
      title: 'Düzeltme talebi',
      id: 'duzeltme',
      paragraphs: [
        'Yayımladığımız bir haberde maddi bir hata (yanlış ad, tarih, rakam, alıntı ya da olgu) gördüğünüzde iletişim formunda “Düzeltme veya cevap hakkı” konusunu seçerek ya da e-posta ile bize yazabilirsiniz. Lütfen haberin bağlantısını, hatalı olduğunu düşündüğünüz bölümü ve doğru bilginin kaynağını ekleyin.',
        'Talebi yazı işleri değerlendirir. Hata doğrulanırsa haber gecikmeden düzeltilir ve haberin sonuna düzeltmenin ne olduğu ve hangi tarihte yapıldığı not edilir. Düzeltme, haberin ilk yayım tarihini değiştirmez; haberin üstünde “Güncellenme” tarihi olarak görünür.',
      ],
    },
    {
      title: 'Cevap ve düzeltme hakkı (tekzip)',
      id: 'cevap-hakki',
      paragraphs: [
        'Hakkında yayımlanan bir haber nedeniyle kişilik hakları zarar gören gerçek ve tüzel kişiler, 5187 sayılı Basın Kanunu’nun 14. maddesi çerçevesinde cevap ve düzeltme hakkını kullanabilir. Cevap ve düzeltme metni, kanuni süreler içinde, düzeltme yapılmaksızın ve ilgili haberle bağlantılı olarak yayımlanır; ayrıca aşağıdaki listede yer alır.',
        'Başvurunuzda adınızı ve iletişim bilgilerinizi, ilgili haberin bağlantısını ve yayımlanmasını istediğiniz cevap metnini iletin. Metin, ilgili haberle orantılı olmalı; suç unsuru ya da üçüncü kişilerin haklarını ihlal eden ifadeler içermemelidir.',
      ],
      links: [{ label: 'Düzeltme veya cevap başvurusu', href: '/iletisim' }],
    },
    {
      title: 'Geri çekme',
      paragraphs: [
        'Bir haberin özünün yanlış olduğu anlaşılırsa haber yayından kaldırılmaz; başına geri çekildiğini ve nedenini açıklayan bir not eklenir. Yalnızca kişilik haklarının korunması, mahkeme kararı ya da kaynağın güvenliği gibi zorunlu durumlarda haber yayından kaldırılır.',
      ],
    },
  ],
}

export const cookies: LegalDoc = {
  label: 'Kişisel verilerin korunması',
  title: 'Çerez politikası',
  updated: UPDATED,
  intro:
    'Bu politika, elis360news.com’u ziyaret ettiğinizde tarayıcınızda hangi bilgilerin saklandığını ve tercihinizi nasıl değiştirebileceğinizi açıklar. Sitede analitik, reklam ya da takip çerezi kullanılmaz.',
  sections: [
    {
      title: 'Zorunlu',
      paragraphs: ['Sitenin çalışması için gereklidir; izin istenmez ve kapatılamaz.'],
      rows: [
        { label: 'elis360-consent', value: 'Çerez tercihinizi hatırlar. Tarayıcınızın yerel depolamasında (localStorage) tutulur, sunucumuza gönderilmez. Siz silene kadar saklanır.' },
        { label: 'Önizleme oturumu', value: 'Yalnızca WordPress’ten taslak haber önizleyen editörlerimize yerleştirilen teknik oturum çerezidir; ziyaretçilere yerleştirilmez.' },
      ],
    },
    {
      title: 'Dış medya (izninizle)',
      paragraphs: [
        'Haberlerdeki videolar YouTube’un gizlilik odaklı adresinden (youtube-nocookie.com) oynatılır. Video yüklendiğinde YouTube (Google) cihazınızda bilgi saklayabilir ve IP adresinizi işleyebilir. Bu nedenle videolar, siz “Tümünü kabul et” demedikçe ya da videonun üzerindeki düğmeyle tek tek izin vermedikçe yüklenmez.',
      ],
    },
    {
      title: 'Analitik ve reklam',
      paragraphs: [
        'Şu anda kullanılmıyor. İleride ziyaretçi ölçümü ya da reklam hizmeti eklenirse bu sayfada listelenir ve yalnızca açık izninizle çalıştırılır.',
      ],
    },
    {
      title: 'Tercihinizi değiştirmek',
      paragraphs: [
        'Sayfanın en altındaki “Çerez tercihleri” bağlantısıyla seçiminizi istediğiniz zaman değiştirebilirsiniz. Tarayıcınızın ayarlarından site verilerini silerek de tercihinizi sıfırlayabilirsiniz.',
      ],
      links: [{ label: 'KVKK aydınlatma metni', href: '/kvkk' }],
    },
  ],
}

export const terms: LegalDoc = {
  label: 'Yasal',
  title: 'Kullanım koşulları',
  updated: UPDATED,
  intro:
    'elis360news.com’u kullanan herkes aşağıdaki koşulları kabul etmiş sayılır. Koşullar değiştiğinde bu sayfa güncellenir; güncel tarih yukarıda yazar.',
  sections: [
    {
      title: 'Telif hakları',
      paragraphs: [
        'Sitedeki haber, fotoğraf, video, grafik ve diğer içeriklerin hakları, aksi belirtilmedikçe ELIS360 NEWS’e aittir ve 5846 sayılı Fikir ve Sanat Eserleri Kanunu ile korunur. İçerikler izin alınmadan çoğaltılamaz, yeniden yayımlanamaz ya da ticari amaçla kullanılamaz.',
        'Haberlerimizden kısa alıntı yapılabilir; alıntının kaynağı “ELIS360 NEWS” olarak belirtilmeli ve habere bağlantı verilmelidir. Fotoğraf ve videolar için ayrıca yazılı izin gerekir.',
      ],
    },
    {
      title: 'Okurların gönderdiği içerik',
      paragraphs: [
        'Haber ihbarı formuyla ya da WhatsApp hattımızla gönderdiğiniz bilgi, fotoğraf ve videoların size ait olduğunu ya da paylaşma hakkınız bulunduğunu kabul edersiniz. Gönderdiğiniz içerik, doğrulandıktan sonra haberde kullanılabilir; kimliğinizi açıkça izin vermediğiniz sürece yayımlamayız.',
      ],
    },
    {
      title: 'Sorumluluk',
      paragraphs: [
        'Haberlerimizi doğrulanmış bilgiye dayanarak hazırlarız; buna rağmen hata fark ettiğinizde Düzeltme ve cevap sayfasındaki yolu izleyebilirsiniz. Sitedeki bilgiler hukuki, mali ya da tıbbi tavsiye yerine geçmez. Bağlantı verdiğimiz üçüncü taraf sitelerin içeriğinden sorumlu değiliz.',
      ],
      links: [{ label: 'Düzeltme ve cevap', href: '/duzeltme-ve-cevap' }],
    },
    {
      title: 'Kişisel veriler ve çerezler',
      paragraphs: ['Kişisel verilerinizin nasıl işlendiği KVKK aydınlatma metninde, tarayıcınızda neyin saklandığı Çerez politikasında açıklanır.'],
      links: [
        { label: 'KVKK aydınlatma metni', href: '/kvkk' },
        { label: 'Çerez politikası', href: '/cerez-politikasi' },
      ],
    },
    {
      title: 'Uygulanacak hukuk',
      paragraphs: ['Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Uyuşmazlıklarda Türkiye Cumhuriyeti mahkemeleri ve icra daireleri yetkilidir.'],
    },
  ],
}

/** WordPress'te düzeltme ve cevap metinlerinin yayımlandığı kategori (kısa adı). /duzeltme-ve-cevap sayfasında listelenir. */
export const CORRECTIONS_CATEGORY = 'duzeltme-ve-cevap'
