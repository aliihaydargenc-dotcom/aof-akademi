export type VisualKind =
  | 'matrix'
  | 'determinant'
  | 'probability'
  | 'derivative'
  | 'integral'
  | 'math-func'
  | 'math-logic'
  | 'math-vector'
  | 'python-data'
  | 'python-copy'
  | 'python-callstack'
  | 'io-flow'
  | 'if-loop'
  | 'python-flow'
  | 'python-oop'
  | 'algo-bigo'
  | 'algo-sort'
  | 'algo-search'
  | 'algo-flowchart'
  | 'algo-tree'
  | 'struct-linear'
  | 'struct-hash'
  | 'struct-graph'
  | 'dikw'
  | 'ai-pipeline'
  | 'ai-learning'
  | 'ai-nn'
  | 'ai-metrics'
  | 'ai-fit';

export interface GuideStep {
  title: string;
  detail: string;
}

export interface LessonGuide {
  tag: string;
  modernExample: string;
  steps: [GuideStep, GuideStep, GuideStep];
  visualKind: VisualKind;
}

const moduleGuides: Record<string, LessonGuide> = {
  'math:5.1': {
    tag: '2026 Öneri Sistemleri',
    modernExample: 'Instagram veya Trendyol’un öneri yapay zekâsı, 250 kullanıcının her biri için 6 farklı davranışı (tıklama, süre, kaydetme…) aynı tabloda tutar. Bu tablo tek bir 250 × 6 matristir: her satır bir kullanıcı, her sütun bir özelliktir.',
    steps: [
      { title: 'Önce Satırları Say (Yatay)', detail: 'Soldan sağa uzanan her çizgi bir gözlemdir. İlk sayı her zaman satır sayısıdır.' },
      { title: 'Sonra Sütunları Say (Dikey)', detail: 'Yukarıdan aşağı inen her kolon bir özelliktir. İkinci sayı sütun sayısıdır.' },
      { title: 'Satır × Sütun Sırasını Koru', detail: 'Sınavda en sık hata ters yazmaktır! 2 satır, 3 sütun varsa boyut 2 × 3 yazılır; transpozda 3 × 2 olur.' },
    ],
    visualKind: 'matrix',
  },
  'math:5.3': {
    tag: 'Doğrusal Dönüşüm ve Alan',
    modernExample: 'Oyun motorlarında veya görsel büyütmede bir 2×2 dönüşüm matrisi ekrandaki birim kareyi genişletir ya da döndürür. |det(A)| yeni alanın kaç kat büyüdüğünü, det(A)=0 ise görüntünün tek çizgiye ezildiğini gösterir.',
    steps: [
      { title: 'Ana Köşegeni Çarp', detail: 'Sol üstten sağ alta (a · d) çarpımını hesapla.' },
      { title: 'Yan Köşegeni Çıkar', detail: 'Sağ üstten sol alta (b · c) çarpımını çıkar: det(A) = ad − bc.' },
      { title: 'Sıfır Kontrolü Yap', detail: 'det(A) ≠ 0 ise matrisin tersi (A⁻¹) vardır; det(A) = 0 ise matris tekildir, tersi yoktur.' },
    ],
    visualKind: 'determinant',
  },
  'math:5.4': {
    tag: 'Geri Dönüşüm ve Ters Matris',
    modernExample: 'Bir sensörden gelen ham koordinatları döndürüp ölçekleyen dönüşümü geri almak (orijinal konuma dönmek) için A⁻¹ ters matrisi gerekir.',
    steps: [
      { title: 'Önce Determinantı Bul', detail: 'det(A) = 0 çıkarsa dur; ters matris yoktur.' },
      { title: '2×2 Ek Matrisi Yaz', detail: 'Ana köşegen elemanlarını yer değiştir (d, a), yan köşegenin işaretini tersine çevir (−b, −c).' },
      { title: '1 / det(A) ile Çarp', detail: 'A⁻¹ = (1 / det(A)) · ek(A) formülüyle tüm elemanları böl.' },
    ],
    visualKind: 'determinant',
  },
  'math:6.5': {
    tag: 'Spam Filtresi ve Koşullu Olasılık',
    modernExample: 'E-posta filtresi bir iletide "ücretsiz" kelimesi geçtiğini gördüğünde (koşul B), o iletinin spam olma olasılığını P(A|B) ile günceller.',
    steps: [
      { title: 'Verilen Koşulu Paydaya Yaz', detail: '"B bilindiğinde" ifadesindeki B olayının olasılığı P(B) paydaya gelir.' },
      { title: 'Ortak Olayı Paya Yaz', detail: 'İkisinin birlikte gerçekleşme olasılığı P(A ∩ B) payda yer alır.' },
      { title: 'Beklenen Değerde Çarp-Topla', detail: 'E(X) sorulursa her değeri kendi olasılığıyla çarpıp topla: Σ x · P(x).' },
    ],
    visualKind: 'probability',
  },
  'math:7.3': {
    tag: 'Yapay Zekâ Eğitimi (Gradyan)',
    modernExample: 'Bir sinir ağı hatasını azaltırken türev f′(w), ağırlığı hangi yöne ve ne kadar kaydırması gerektiğini söyleyen pusuladır.',
    steps: [
      { title: 'Üssü Başa Al, Üssü 1 Azalt', detail: 'xⁿ türevi n·xⁿ⁻¹ olur; sabit sayının türevi her zaman 0’dır.' },
      { title: 'Eğimi Yorumla', detail: 'f′(x) > 0 ise fonksiyon artıyor, f′(x) < 0 ise azalıyor, f′(x) = 0 ise tepe/dip adayıdır.' },
      { title: 'İkinci Türevle Test Et', detail: 'f″(x) < 0 yerel maksimum, f″(x) > 0 yerel minimum gösterir.' },
    ],
    visualKind: 'derivative',
  },
  'math:7.5': {
    tag: 'Gradyan İnişi (Gradient Descent)',
    modernExample: 'ChatGPT veya görüntü modelleri eğitilirken her adımda w_yeni = w − η · L′(w) kuralıyla hata vadisinin dibine inilir.',
    steps: [
      { title: 'Mevcut Noktada Türev Al', detail: 'Kayıp fonksiyonu L(w)’nin verilen w değerindeki eğimi L′(w)’yi hesapla.' },
      { title: 'Öğrenme Oranıyla Çarp', detail: 'Adım büyüklüğü η · L′(w) değerini bul.' },
      { title: 'Mevcut Ağırlıktan Çıkar', detail: 'Eğimin ters yönüne gitmek için w − η · L′(w) işlemini uygula.' },
    ],
    visualKind: 'derivative',
  },
  'math:8.3': {
    tag: 'ROC-AUC ve Birikimli Alan',
    modernExample: 'Bir yapay zekâ modelinin sınıflandırma başarısını ölçen AUC puanı, ROC eğrisinin altında kalan belirli integral alanıdır.',
    steps: [
      { title: 'Ters Türevi Bul', detail: 'xⁿ için kuvveti 1 artırıp yeni kuvvete böl: xⁿ⁺¹ / (n+1).' },
      { title: 'Üst Sınırı Yaz − Alt Sınırı Çıkar', detail: 'F(b) − F(a) farkını hesapla; belirli integralde +C sadeleşir.' },
      { title: 'Geometrik Alan Sorulursa Dikkat', detail: 'Eğri x ekseninin altına iniyorsa negatif alanı mutlak değerle topla.' },
    ],
    visualKind: 'integral',
  },
  'python:1.1': {
    tag: 'Programlama Mantığı · Girdi → İşlem → Çıktı',
    modernExample: 'Bir müze veya sinema bilet kioskunda sistem önce ziyaretçinin yaşını alır (Girdi), indirim kuralına göre fiyatı hesaplar (İşlem) ve sonucu ekrana yazar (Çıktı). Tüm yazılımlar bu 3 adımlı akışla çalışır.',
    steps: [
      { title: '1. Önce Girdiyi Al (Oku)', detail: 'Program hesap yapmadan önce dışarıdan gerekli veriyi (yaş, sayı, isim) almalıdır.' },
      { title: '2. Sonra İşlemi Yap (Hesapla)', detail: 'Alınan veriyi koşul veya formülden geçirip sonucu üretirsin.' },
      { title: '3. En Son Çıktıyı Ver (Yaz)', detail: 'Hesaplama bitince sonucu print() ile ekrana yazdırırsın.' },
    ],
    visualKind: 'io-flow',
  },
  'python:5.2': {
    tag: 'E-Ticaret Sepet ve Stok Sözlüğü',
    modernExample: 'Trendyol sepet API’si ürün kodunu anahtar, adedini değer olarak dict içinde tutar; olmayan üründe KeyError yememek için .get("urun", 0) kullanır.',
    steps: [
      { title: 'Köşeli Parantez Yerine .get()', detail: 'sozluk[anahtar] yoksa hata verir; sozluk.get(anahtar, 0) güvenlidir.' },
      { title: 'Kümede Tekrar Yoktur', detail: 'set yapısı {1, 2, 2} yazsan bile benzersiz {1, 2} elemanlarını saklar.' },
      { title: 'Birleşim ve Kesişim', detail: 'a | b birleşim, a & b kesişim verir; len() benzersiz eleman sayısını döndürür.' },
    ],
    visualKind: 'python-data',
  },
  'python:6.3': {
    tag: 'API ve Dosya Hata Yönetimi',
    modernExample: 'Kullanıcı sayı yerine metin girdiğinde veya internet koptuğunda uygulamanın çökmemesi için try–except–else–finally zinciri kurulur.',
    steps: [
      { title: 'try İçinde Riskli İşlemi Dene', detail: 'int(girdi) veya dosya açma gibi hata çıkarabilecek satırı try içine koy.' },
      { title: 'except vs else Farkını Bil', detail: 'Hata çıkarsa except çalışır; hiç hata çıkmazsa else bloğu çalışır.' },
      { title: 'finally Her Zaman Çalışır', detail: 'Hata olsa da olmasa da temizlik (dosya/bağlantı kapatma) için finally devreye girer.' },
    ],
    visualKind: 'python-flow',
  },
  'python:7.3': {
    tag: 'Nesne Tabanlı Sipariş Modeli',
    modernExample: 'Bir kargo uygulamasında her yeni paket oluşturulduğunda __init__ metodu takip numarasını ve ağırlığı otomatik başlatır.',
    steps: [
      { title: '__init__ Başlatıcıdır', detail: 'Sınıftan nesne üretildiği anda ilk çalışan metottur; ilk parametresi self olur.' },
      { title: 'self Nesnenin Kendisidir', detail: 'self.fiyat = fiyat dediğinde o nesneye özel veri alanını bağlarsın.' },
      { title: 'Sınıf vs Nesne Niteliği', detail: 'Metotların dışında tanımlanan nitelik tüm nesnelerce paylaşılır.' },
    ],
    visualKind: 'python-oop',
  },
  'python:8.1': {
    tag: 'Kalıtım ve super() Zinciri',
    modernExample: 'Ödeme sisteminde KrediKarti ve Havale sınıfları ortak Odeme üst sınıfından miras alır; super() ile ortak doğrulamayı tekrar yazmadan çağırır.',
    steps: [
      { title: 'Ortak Özellikleri Üst Sınıfa Al', detail: 'Alt sınıf parantez içinde üst sınıfı belirtir: class Alt(Ust):' },
      { title: 'super() ile Üst Metodu Çağır', detail: 'Ezilen (override) metotta üst sınıfın davranışını korumak için super().metot() kullan.' },
      { title: 'MRO Sırasını Unutma', detail: 'Çoklu kalıtımda Python önce soldan sağa ve aşağıdan yukarıya (MRO) metot arar.' },
    ],
    visualKind: 'python-oop',
  },
  'algorithms:5.3': {
    tag: 'Ölçeklenebilirlik ve Big-O',
    modernExample: '100 kullanıcıda 2 ms süren kötü bir O(n²) algoritma, kullanıcı sayısı 1.000’e (10 katına) çıktığında 10² = 100 kat yavaşlayarak 200 ms’ye fırlar.',
    steps: [
      { title: 'En Büyük Terimi Tut', detail: '5n² + 20n + 4 ifadesinde sabitleri ve küçük terimleri at: O(n²).' },
      { title: 'İç İçe Döngüleri Çarp', detail: 'n turluk döngünün içinde n turluk döngü varsa karmaşıklık n · n = O(n²)’dir.' },
      { title: '10 Kat Kuralını Uygula', detail: 'Girdi k katına çıkarsa O(n) sürede k kat, O(n²) sürede k² kat artış olur.' },
    ],
    visualKind: 'algo-bigo',
  },
  'algorithms:7.3': {
    tag: 'Klasör Ağacı ve Karar Ağaçları',
    modernExample: 'Bilgisayarındaki klasör yapısı veya yapay zekâdaki karar ağaçları bir kök düğümden dallanır; N düğümlü her ağaçta tam N − 1 bağlantı vardır.',
    steps: [
      { title: 'Kök ve Yaprakları Ayır', detail: 'En üstteki düğüm köktür; çocuğu olmayan uç düğümler yapraktır.' },
      { title: 'Kenar Sayısı = Düğüm − 1', detail: '8 düğümlü bir ağaçta her zaman 7 kenar bulunur.' },
      { title: 'Gezinme Sırasını Kodla', detail: 'Pre (Kök başta), In (Kök ortada), Post (Kök sonda).' },
    ],
    visualKind: 'algo-tree',
  },
  'structures:5.2': {
    tag: 'Rehberde İkili Arama (Binary Search)',
    modernExample: '1024 kişilik alfabetik telefon rehberinde bir ismi baştan tek tek aramak yerine tam ortadan bölerek en fazla log₂(1024) = 10 adımda bulursun.',
    steps: [
      { title: 'Verinin Sıralı Olduğundan Emin Ol', detail: 'İkili arama yalnızca sıralı dizi veya listelerde çalışır.' },
      { title: 'Orta İndisi Hesapla', detail: 'orta = alt + floor((ust − alt) / 2) formülüyle ortanca elemana bak.' },
      { title: 'Yarıyı Tek Hamlede Ele', detail: 'Hedef ortadan küçükse sola, büyükse sağa geç; her adımda alan yarıya iner.' },
    ],
    visualKind: 'algo-tree',
  },
  'structures:6.1': {
    tag: 'Spotify Çalma Listesi (Bağlı Liste)',
    modernExample: 'Çalma listesinde araya şarkı eklerken tüm şarkıları kaydırmak yerine sadece önceki şarkının next okunu yeni şarkıya bağlarsın.',
    steps: [
      { title: 'Düğüm = Veri + İşaretçi', detail: 'Her düğüm kendi değerini ve sonraki düğümün adresini (next) tutar.' },
      { title: 'Silmede Önceki Bağı Güncelle', detail: 'A → B → C listesinde B silinirse A.next doğrudan C’ye bağlanır.' },
      { title: 'Başa Ekleme O(1) Sürededir', detail: 'Yeni düğümün next’i eski head’i gösterir, head güncellenir.' },
    ],
    visualKind: 'struct-linear',
  },
  'structures:8.2': {
    tag: 'Sosyal Ağ ve Harita Rotaları (BFS/DFS)',
    modernExample: 'LinkedIn "2. derece bağlantı" önerirken katman katman ilerleyen BFS’yi; labirent çözümü ise en derine dalan DFS’yi kullanır.',
    steps: [
      { title: 'BFS = Kuyruk (FIFO) + Katman', detail: 'Başlangıca 1 adım uzaklıktakiler bitmeden 2 adım uzaklığa geçmez; en kısa yolu bulur.' },
      { title: 'DFS = Yığın (LIFO) + Derinlik', detail: 'Bir daldan gidebildiği kadar derine iner, tıkanınca geri döner.' },
      { title: 'Ziyaret Edilenleri İşaretle', detail: 'Döngüye girmemek için ziyaret edilen düğümleri mutlaka kaydet.' },
    ],
    visualKind: 'struct-graph',
  },
  'ai:5.1': {
    tag: 'Kredi ve Kalite Kontrol Modelleri',
    modernExample: 'Bir fabrika kamerası etiketlenmiş "sağlam/hasarlı" ürün fotoğraflarıyla eğitiliyorsa denetimli öğrenme; etiketsiz müşteri gruplama ise denetimsiz kümelemedir.',
    steps: [
      { title: 'Etiket Var mı Kontrol Et', detail: 'Doğru cevaplar (etiketler) veride hazırsa Denetimli Öğrenme’dir.' },
      { title: 'Çıktı Türüne Bak', detail: 'Sınıf/kategori tahmini Sınıflandırma, sayısal değer tahmini Regresyon’dur.' },
      { title: 'Test Verisini Ayrı Tut', detail: 'Modelin ezberleyip ezberlemediğini hiç görmediği test setiyle ölç.' },
    ],
    visualKind: 'ai-pipeline',
  },
  'ai:7.1': {
    tag: 'Sağlıkta Yapay Zekâ ve Duyarlılık',
    modernExample: 'Kanser taramasında hasta bir kişiyi gözden kaçırmak (Yanlış Negatif) çok risklidir; bu yüzden gerçek hastaları yakalayan Duyarlılık (Recall) önceliklidir.',
    steps: [
      { title: 'Hata Maliyetini Karşılaştır', detail: 'Yanlış Negatif mi (hastayı kaçırmak) yoksa Yanlış Pozitif mi daha tehlikeli?' },
      { title: 'Duyarlılık Formülünü Hatırla', detail: 'Duyarlılık = Doğru Pozitif / (Doğru Pozitif + Yanlış Negatif).' },
      { title: 'Son Kararı Hekime Bırak', detail: 'Yüksek riskli tıbbi kararlarda yapay zekâ karar desteği sunar, onay insandadır.' },
    ],
    visualKind: 'ai-metrics',
  },
  'ai:8.2': {
    tag: 'LLM Halüsinasyonlarını Doğrulama',
    modernExample: 'Üretken yapay zekâ çok ikna edici bir dille var olmayan bir kanun maddesi veya kitap sayfası uydurabilir; buna halüsinasyon denir.',
    steps: [
      { title: 'Özgüvenli Üsluba Kanma', detail: 'Akıcı Türkçe yazım, bilginin doğru olduğu anlamına gelmez.' },
      { title: 'Kaynağı Bağımsız Doğrula', detail: 'Verilen atıf, tarih veya istatistiği birincil kaynaktan kontrol et.' },
      { title: 'Bağlam ve Sınırları Sorgula', detail: 'Veri seti güncel mi, hangi grubu dışarıda bırakıyor olabilir?' },
    ],
    visualKind: 'ai-pipeline',
  },
};

const unitDefaults: Record<string, LessonGuide> = {
  'math:1': {
    tag: 'Yapay Zekâda Sayısal Temsil',
    modernExample: 'Bir yapay zekâ modeli metni veya görüntüyü doğrudan anlamaz; her piksel parlaklığını veya kelime puanını sayısal vektör ve işlemlere çevirir.',
    steps: [
      { title: 'İşlem Önceliğini Koru', detail: 'Parantez → Üs → Çarpma/Bölme → Toplama/Çıkarma sırasını bozma.' },
      { title: 'İşaretlere Dikkat Et', detail: 'İki eksi işaretinin çarpımı artı (+) verir.' },
      { title: 'Satır ve Sütunu Ayır', detail: 'Veri tablolarında gözlemler satır, özellikler sütundur.' },
    ],
    visualKind: 'matrix',
  },
  'math:2': {
    tag: 'Kural Motorları ve Kümeler',
    modernExample: 'Bir e-ticaret kampanya motoru "Sepet > 500 TL VE (İlk Sipariş VEYA VIP Üye)" mantık önermesiyle indirim uygular.',
    steps: [
      { title: 'Bağlaç Doğruluk Tablosunu Bil', detail: 'VE (∧) yalnız ikisi doğruysa doğru; VEYA (∨) biri doğruysa doğrudur.' },
      { title: 'Koşullu Önerme (p ⇒ q)', detail: 'Yalnız doğru öncülden yanlış sonuca gidildiğinde (1 ⇒ 0) yanlıştır.' },
      { title: 'Kesişimi İki Kez Sayma', detail: 's(A ∪ B) = s(A) + s(B) − s(A ∩ B).' },
    ],
    visualKind: 'probability',
  },
  'math:3': {
    tag: 'Aktivasyon Fonksiyonları (ReLU)',
    modernExample: 'Sinir ağlarında ReLU(x) = max(0, x) fonksiyonu negatif sinyalleri sıfırlayıp pozitif sinyalleri doğrusal geçirerek öğrenmeyi hızlandırır.',
    steps: [
      { title: 'İçten Dışa Hesapla', detail: 'Bileşke (f ∘ g)(x) işleminde önce g(x)’i bul, sonucunu f’ye yaz.' },
      { title: 'Eğim = Değişim Hızı', detail: 'Doğrusal grafikte eğim (y₂ − y₁) / (x₂ − x₁) oranıdır.' },
      { title: 'Logaritma Üssü Sorar', detail: 'log₂32 = 5 demek 2⁵ = 32 demektir.' },
    ],
    visualKind: 'derivative',
  },
  'math:4': {
    tag: 'Vektör Benzerliği (Embedding)',
    modernExample: 'Yapay zekâ iki cümlenin anlamca ne kadar yakın olduğunu, cümle vektörlerinin iç çarpımı (dot product) ve Öklid uzaklığı ile ölçer.',
    steps: [
      { title: 'Karşılıklı Bileşenleri Çarp', detail: 'u · v iç çarpımında x’leri kendi arasında, y’leri kendi arasında çarpıp topla.' },
      { title: 'Dik Vektör Testi', detail: 'u · v = 0 çıkıyorsa iki vektör birbirine diktir (ortogonal).' },
      { title: 'Uzaklıkta Karekökü Unutma', detail: 'Öklid uzaklığı farkların kareleri toplamının kareköküdür.' },
    ],
    visualKind: 'matrix',
  },
  'math:5': moduleGuides['math:5.1'],
  'math:6': {
    tag: 'Veri Dağılımı ve Ölçekleme',
    modernExample: 'Maaş (50.000 TL) ile yaş (25) aynı modele girmeden önce z-skoru veya min-max ile 0–1 aralığına ölçeklenir.',
    steps: [
      { title: 'Aykırı Değer Varsa Medyan Seç', detail: 'Çok yüksek tek bir değer ortalamayı bozar, medyanı bozmaz.' },
      { title: 'IQR = Q3 − Q1', detail: 'Verinin ortadaki %50’lik yayılımını çeyrekler açıklığı gösterir.' },
      { title: 'Olasılık Toplamı 1’dir', detail: 'Tüm olasılık değerleri 0 ile 1 arasında kalır.' },
    ],
    visualKind: 'probability',
  },
  'math:7': moduleGuides['math:7.3'],
  'math:8': moduleGuides['math:8.3'],
  'python:1': {
    tag: 'Programlama Temeli · Girdi → İşlem → Çıktı',
    modernExample: 'Bir bilet gişesinde veya kahve sipariş ekranında önce veri alınır (input), sonra tutar hesaplanır, en son ekrana yazdırılır (print).',
    steps: [
      { title: 'Önce Girdiyi Al', detail: 'Kullanıcıdan veya dosyadan gerekli bilgiyi oku.' },
      { title: 'Sonra İşlemi Yap', detail: 'Veriyi formül veya koşulla işle.' },
      { title: 'En Son Çıktıyı Yaz', detail: 'Üretilen sonucu print() ile ekranda göster.' },
    ],
    visualKind: 'io-flow',
  },
  'python:2': {
    tag: 'Dinamik Tipleme ve Girdi Dönüşümü',
    modernExample: 'Formdan gelen yaş veya fiyat verisi input() ile her zaman metin (str) olarak gelir; işlem öncesi int() veya float() dönüşümü gerekir.',
    steps: [
      { title: 'input() Daima str Döndürür', detail: '"12" * 2 işlemi 24 değil "1212" üretir!' },
      { title: 'int() ve round() Farkı', detail: 'int(3.9) ondalığı kesip 3 yapar; round() en yakına yuvarlar.' },
      { title: 'Değişkenler Nesneye İşaret Eder', detail: 'x yeniden atandığında önceki kopya y ilk değerini korur.' },
    ],
    visualKind: 'python-data',
  },
  'python:3': {
    tag: 'Koşullu Akış ve Döngüler',
    modernExample: 'Bir sohbet botu gelen komuta göre match-case veya if-elif dallanmasıyla farklı yanıt modüllerini tetikler.',
    steps: [
      { title: 'İlk Doğru Dalda Durur', detail: 'if-elif zincirinde ilk sağlanan koşul çalışır, alt dallar atlanır.' },
      { title: 'range(bas, bit, adim)', detail: 'Bitiş değeri dahil değildir: range(2, 9, 3) → 2, 5, 8 üretir.' },
      { title: 'break vs continue', detail: 'break döngüyü bitirir, continue o turu atlayıp sonraki tura geçer.' },
    ],
    visualKind: 'if-loop',
  },
  'python:4': {
    tag: 'Modüler Fonksiyonlar ve Kapsam',
    modernExample: 'Tekrarlanan fiyat veya KDV hesapları varsayılan parametreli fonksiyonlara taşınarak kod tekrarı önlenir.',
    steps: [
      { title: 'return Sonucu Döndürür', detail: 'print() sadece ekrana yazar; return değeri çağıran yere geri verir.' },
      { title: 'Yerel vs Global Kapsam', detail: 'Fonksiyon içindeki atama dışarıdaki aynı adlı değişkeni değiştirmez.' },
      { title: 'Varsayılan Parametre', detail: 'Parametre verilmezse tanımdaki varsayılan değer kullanılır.' },
    ],
    visualKind: 'if-loop',
  },
  'python:5': moduleGuides['python:5.2'],
  'python:6': moduleGuides['python:6.3'],
  'python:7': moduleGuides['python:7.3'],
  'python:8': moduleGuides['python:8.1'],
  'algorithms:1': {
    tag: 'Gerçek Dünya Algoritma Tasarımı',
    modernExample: 'Yemeksepeti kurye yönlendirmesi gibi problemlerde her adım belirsizlik bırakmadan kesin ve sonlu tanımlanmalıdır.',
    steps: [
      { title: 'Kesinlik ve Sonluluk', detail: 'Her adım tek anlamlı olmalı ve sonlu adımda bitmelidir.' },
      { title: 'Özyineleme Belleği', detail: 'Her açık özyinelemeli çağrı yığında (stack) ek bellek tutar.' },
      { title: 'Dinamik Programlama', detail: 'Aynı alt problemi tekrar çözmek yerine önceki sonucu tabloda sakla.' },
    ],
    visualKind: 'algo-bigo',
  },
  'algorithms:2': {
    tag: 'Temel Veri Yapısı Seçimi',
    modernExample: 'Tarayıcıda "Geri" tuşu son gezilen sayfayı açtığı için Yığın (LIFO), müşteri hizmetleri sırası ise Kuyruk (FIFO) kullanır.',
    steps: [
      { title: 'LIFO = Yığın (Stack)', detail: 'Son giren ilk çıkar (Pop en üsttekini alır).' },
      { title: 'FIFO = Kuyruk (Queue)', detail: 'İlk giren ilk çıkar (Dequeue en öndekini alır).' },
      { title: 'Graf Dereceleri', detail: 'Yönlü grafta düğüme gelen oklar giriş derecesidir.' },
    ],
    visualKind: 'struct-linear',
  },
  'algorithms:3': {
    tag: 'Akış Şeması ve Problem Çözümleme',
    modernExample: 'Kod yazmaya geçmeden önce girdileri, koşulları ve karar elmaslarını çizmek mantık hatalarını %70 azaltır.',
    steps: [
      { title: 'Sembolleri Tanı', detail: 'Oval başla/bitir, paralelkenar girdi/çıktı, dikdörtgen işlem, eşkenar dörtgen karardır.' },
      { title: 'Sözde Kod (Pseudocode)', detail: 'Dilden bağımsız adımları anlaşılır biçimde sırala.' },
      { title: 'Söz Dizimi vs Mantık Hatası', detail: 'Kod çalışıp yanlış sonuç veriyorsa mantık hatasıdır.' },
    ],
    visualKind: 'if-loop',
  },
  'algorithms:4': {
    tag: 'Döngü İzleme ve Sayaçlar',
    modernExample: 'Sensörden gelen hatalı ölçümleri continue ile atlayıp geçerli verileri saymak klasik bir döngü izleme kalıbıdır.',
    steps: [
      { title: 'Değişken Tablosu Çiz', detail: 'Her turda sayaç ve toplam değerlerini yan yana yaz.' },
      { title: 'Sınır Koşuluna Bak', detail: '< ile <= arasındaki 1 turluk farkı dikkatle kontrol et.' },
      { title: 'İç İçe Turları Çarp', detail: 'Dış tur × iç tur toplam yürütme sayısını verir.' },
    ],
    visualKind: 'if-loop',
  },
  'algorithms:5': moduleGuides['algorithms:5.3'],
  'algorithms:6': {
    tag: 'Sıralama ve Arama Seçimi',
    modernExample: 'Milyonlarca kaydı sıralarken O(n log n) çalışan Merge/Quick Sort, O(n²) Kabarcık sıralamaya göre binlerce kat hızlıdır.',
    steps: [
      { title: 'Kararlılığı Kontrol Et', detail: 'Eş puanlı kayıtların sırası korunacaksa kararlı algoritma seç.' },
      { title: 'Sıralı Veride İkili Arama', detail: 'Her adımda ortadaki elemana bakarak yarıyı ele.' },
      { title: 'İlk Tur Mantığını İzle', detail: 'Seçmeli sıralamada ilk turda en küçük eleman en başa gelir.' },
    ],
    visualKind: 'algo-bigo',
  },
  'algorithms:7': moduleGuides['algorithms:7.3'],
  'algorithms:8': {
    tag: 'Zeki ve Kriptografik Algoritmalar',
    modernExample: 'HTTPS bağlantılarında anahtar paylaşımı asimetrik şifreleme ile, hızlı veri şifrelemesi ise simetrik şifreleme ile yapılır.',
    steps: [
      { title: 'Öğrenme Türünü Ayır', detail: 'Etiketli → Denetimli, Etiketsiz → Kümeleme (Denetimsiz).' },
      { title: 'Karar Ağacında Entropi', detail: 'Belirsizliği en çok azaltan özellik köke yakın seçilir.' },
      { title: 'Genetik Algoritma Adımları', detail: 'Seçilim → Çaprazlama (parça birleştirme) → Mutasyon.' },
    ],
    visualKind: 'ai-pipeline',
  },
  'structures:1': {
    tag: '.NET / C# Temel Türler ve Karmaşıklık',
    modernExample: 'Finans veya oyun uygulamalarında 64 bit tam sayı için long, büyük girdi analizi için Big-O üst sınırı kullanılır.',
    steps: [
      { title: 'C# Tür Boyutlarını Bil', detail: 'int 32-bit, long 64-bit, float 32-bit ondalıklı, bool mantıksaldır.' },
      { title: 'En İyi vs En Kötü Durum', detail: 'Doğrusal aramada en iyi durum O(1), en kötü durum O(n)’dir.' },
      { title: 'Ölçek Etkisi', detail: 'O(n²) algoritmada veri 10 kat artarsa süre 100 kat artar.' },
    ],
    visualKind: 'algo-bigo',
  },
  'structures:2': {
    tag: 'Diziler, Küme ve Sözlükler',
    modernExample: 'C# Dictionary<string, string> ile kullanıcı ID’sinden profil bilgisine O(1) ortalama sürede erişilir; HashSet yinelenenleri eler.',
    steps: [
      { title: 'Düzensiz (Jagged) Dizi', detail: 'int[3][] ifadesinde her satır farklı uzunlukta olabilir.' },
      { title: 'HashSet Tekrarı Önler', detail: 'Aynı eleman ikinci kez eklense bile Count artmaz.' },
      { title: 'Dictionary Anahtar-Değer', detail: 'Her anahtar benzersizdir ve doğrudan değerine erişilir.' },
    ],
    visualKind: 'python-data',
  },
  'structures:3': {
    tag: 'Yığın (Stack) ve Kuyruk (Queue)',
    modernExample: 'Metin editöründe "Geri Al" işlemi Stack (LIFO), yazıcı veya banka çağrı sırası Queue (FIFO) yapısıyla çalışır.',
    steps: [
      { title: 'Stack: Push, Pop, Peek', detail: 'En son eklenen en üsttedir; Pop çıkarır, Peek silmeden okur.' },
      { title: 'Queue: Enqueue, Dequeue', detail: 'İlk eklenen en öndedir; Dequeue baştan çıkarır.' },
      { title: 'CopyTo Sırasına Dikkat', detail: 'C# Stack.CopyTo en üstteki (son giren) elemandan başlayarak kopyalar.' },
    ],
    visualKind: 'struct-linear',
  },
  'structures:4': {
    tag: 'Sıralama Algoritmaları İzleme',
    modernExample: 'Sıralama testlerinde iki algoritmayı adil kıyaslamak için ikisine de aynı verinin ayrı kopyası verilmelidir.',
    steps: [
      { title: 'Selection Sort İlk Tur', detail: 'Dizideki en küçük elemanı bul ve 0. indistekiyle yer değiştir.' },
      { title: 'Insertion Sort Kaydırma', detail: 'Yeni elemanı soldaki sıralı kısımda uygun yerine kaydırarak sok.' },
      { title: 'Quicksort Pivotu', detail: 'Pivot seç, küçükleri sola büyükleri sağa ayır.' },
    ],
    visualKind: 'algo-bigo',
  },
  'structures:5': moduleGuides['structures:5.2'],
  'structures:6': moduleGuides['structures:6.1'],
  'structures:7': {
    tag: 'İkili Arama Ağaçları (BST) ve Denge',
    modernExample: 'Veritabanı indeksleri (B-Tree / AVL) milyonlarca satır içinde aramayı O(log n) hızında tutmak için ağaç dengesini korur.',
    steps: [
      { title: 'BST Kuralı: Sol < Kök < Sağ', detail: 'Aranan değer kökten küçükse sola, büyükse sağa git.' },
      { title: 'Inorder = Küçükten Büyüğe', detail: 'BST üzerinde Inorder (sol–kök–sağ) daima sıralı çıktı verir.' },
      { title: 'AVL Rotasyonu', detail: 'Sıralı eklemede ağacın tek çizgiye bozulmasını döndürmelerle önler.' },
    ],
    visualKind: 'algo-tree',
  },
  'structures:8': moduleGuides['structures:8.2'],
  'ai:1': {
    tag: 'Yapay Zekâ Yaklaşımları ve Kapsam',
    modernExample: 'Sabit kurallarla fatura ayıran program geleneksel yazılımdır; örneklerden öğrenen model makine öğrenmesidir.',
    steps: [
      { title: 'Kural vs Öğrenme', detail: 'Kuralları insan elle yazdıysa kural tabanlı; veriden öğrendiyse ML’dir.' },
      { title: 'Dar Yapay Zekâ', detail: 'Bugünkü sistemler tek bir göreve odaklanan Dar YZ sınıfındadır.' },
      { title: 'Çoklu Zekâ ve Sınırlar', detail: 'Yapay zekâ örüntü işler; insan empatisi ve bağlam yargısı ayrıdır.' },
    ],
    visualKind: 'ai-pipeline',
  },
  'ai:2': {
    tag: 'Tarihsel Dönüm Noktaları ve Turing',
    modernExample: '1936’da Turing’in hesaplanabilirlik kuramı ve 1950’deki Taklit Oyunu, bugünkü sohbet modellerinin değerlendirme temelidir.',
    steps: [
      { title: 'Geri Besleme Döngüsü', detail: 'Termostat veya akıllı sera ölçtüğü çıktıya göre yeni girdi ayarlar.' },
      { title: 'Turing Testi', detail: 'Yalnız yazılı sohbet üzerinden insan-makine ayrımı hedeflenir.' },
      { title: 'Sembolik YZ', detail: 'Logic Theorist gibi sistemler mantık kurallarıyla ispat üretir.' },
    ],
    visualKind: 'ai-pipeline',
  },
  'ai:3': {
    tag: 'DIKW Piramidi ve Veri Türleri',
    modernExample: 'JSON API yanıtları yarı yapılandırılmış, anket "düşük/orta/yüksek" seviyeleri sıralı (ordinal) veridir.',
    steps: [
      { title: 'DIKW Basamakları', detail: 'Ham Veri → İşlenmiş Enformasyon → Örüntülü Bilgi → Karar Bilgeliği.' },
      { title: 'Yapısal Durum', detail: 'SQL tablosu yapılandırılmış, JSON yarı yapılandırılmış, video yapılandırılmamıştır.' },
      { title: 'Nominal vs Ordinal', detail: 'Şehir adı nominal (sırasız); eğitim düzeyi ordinaldir (sıralı).' },
    ],
    visualKind: 'dikw',
  },
  'ai:4': {
    tag: 'Veri Kalitesi ve Mahremiyet',
    modernExample: 'Nadir arızalar için simülasyonla üretilen veriler sentetik veridir; şifreli veride işlem yapmaya homomorfik şifreleme denir.',
    steps: [
      { title: 'Temsiliyet Kontrolü', detail: 'Yalnız sessiz odada eğitilen ses modeli sokakta başarısız olur.' },
      { title: 'Tutarlılık ve Etiketleme', detail: 'Aynı tarih/birim biçimi tutarlılığı artırır.' },
      { title: 'GPU Paralelliği', detail: 'Binlerce matris işlemini aynı anda yürüterek eğitimi hızlandırır.' },
    ],
    visualKind: 'ai-metrics',
  },
  'ai:5': moduleGuides['ai:5.1'],
  'ai:6': {
    tag: 'İnsan-YZ İş Birliği ve Otomasyon Yanılgısı',
    modernExample: 'Belediye sistemi arıza önceliğini önerip son onayı mühendise bırakıyorsa bu karar desteğidir; körü körüne onaylamak otomasyon yanlılığıdır.',
    steps: [
      { title: 'Karar Desteği vs Tam Otomasyon', detail: 'Son imza insandaysa karar desteği söz konusudur.' },
      { title: 'Otomasyon Yanılgısından Kaçın', detail: 'Sistemin önerisini kanıt kontrolü yapmadan doğru sayma.' },
      { title: 'Açıklanabilirlik İste', detail: 'Modelin hangi özelliğe dayanarak karar verdiğini sorgula.' },
    ],
    visualKind: 'ai-pipeline',
  },
  'ai:7': moduleGuides['ai:7.1'],
  'ai:8': moduleGuides['ai:8.2'],
};

export function resolveVisualKind(courseId: string, moduleId: string, fallback: VisualKind): VisualKind {
  const key = `${courseId}:${moduleId}`;
  const unit = Number(moduleId.split('.')[0]);

  // Python exact curriculum mapping (59 modules)
  if (courseId === 'python') {
    if (key === 'python:5.5' || key === 'python:2.6') return 'python-copy';
    if (unit === 1 || unit === 2) return 'io-flow';
    if (unit === 3) return 'if-loop';
    if (unit === 4) return 'python-callstack';
    if (unit === 5) return 'python-data';
    if (unit === 6) return 'python-flow';
    if (unit === 7 || unit === 8) return 'python-oop';
  }

  // Math exact curriculum mapping (40 modules)
  if (courseId === 'math') {
    if (unit === 1) return key === 'math:1.2' ? 'math-vector' : 'math-func';
    if (unit === 2) return 'math-logic';
    if (unit === 3) return 'math-func';
    if (unit === 4) return 'math-vector';
    if (unit === 5) return key === 'math:5.3' || key === 'math:5.4' ? 'determinant' : 'matrix';
    if (unit === 6) return 'probability';
    if (unit === 7) return 'derivative';
    if (unit === 8) return 'integral';
  }

  // Algorithms exact curriculum mapping (40 modules)
  if (courseId === 'algorithms') {
    if (key === 'algorithms:1.3') return 'python-callstack';
    if (key === 'algorithms:1.5') return 'struct-hash';
    if (unit === 1) return 'algo-flowchart';
    if (unit === 2) return key === 'algorithms:2.5' ? 'algo-tree' : 'struct-linear';
    if (unit === 3) return 'algo-flowchart';
    if (unit === 4) return 'if-loop';
    if (unit === 5) return 'algo-bigo';
    if (unit === 6) return key === 'algorithms:6.5' ? 'algo-search' : 'algo-sort';
    if (unit === 7) return key === 'algorithms:7.1' || key === 'algorithms:7.2' ? 'struct-linear' : 'algo-tree';
    if (unit === 8) {
      if (key === 'algorithms:8.3') return 'ai-nn';
      if (key === 'algorithms:8.1' || key === 'algorithms:8.2') return 'ai-learning';
      return 'algo-flowchart';
    }
  }

  // Structures exact curriculum mapping (41 modules)
  if (courseId === 'structures') {
    if (unit === 1) return key === 'structures:1.3' || key === 'structures:1.6' ? 'algo-bigo' : 'algo-flowchart';
    if (unit === 2) return key === 'structures:2.3' || key === 'structures:2.4' ? 'struct-hash' : 'python-data';
    if (unit === 3) return 'struct-linear';
    if (unit === 4) return 'algo-sort';
    if (unit === 5) return 'algo-search';
    if (unit === 6) return 'struct-linear';
    if (unit === 7) return 'algo-tree';
    if (unit === 8) return 'struct-graph';
  }

  // AI exact curriculum mapping (40 modules)
  if (courseId === 'ai') {
    if (unit === 1 || unit === 2) return 'ai-pipeline';
    if (unit === 3) return 'dikw';
    if (unit === 4) return key === 'ai:4.3' ? 'ai-metrics' : 'ai-pipeline';
    if (unit === 5) {
      if (key === 'ai:5.2') return 'ai-nn';
      if (key === 'ai:5.1') return 'ai-learning';
      if (key === 'ai:5.3' || key === 'ai:5.4') return 'ai-fit';
      return 'ai-pipeline';
    }
    if (unit === 6) return key === 'ai:6.4' || key === 'ai:6.5' ? 'ai-metrics' : 'ai-pipeline';
    if (unit === 7) return key === 'ai:7.1' ? 'ai-metrics' : 'ai-learning';
    if (unit === 8) return 'ai-pipeline';
  }

  return fallback;
}

export function getLessonGuide(courseId: string, moduleId: string): LessonGuide {
  const exact = moduleGuides[`${courseId}:${moduleId}`];
  const unit = moduleId.split('.')[0];
  const base = exact ?? unitDefaults[`${courseId}:${unit}`] ?? unitDefaults['math:5'];
  return {
    ...base,
    visualKind: resolveVisualKind(courseId, moduleId, base.visualKind),
  };
}
