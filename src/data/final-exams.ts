import type { Course, FinalExamPreset, Question } from '../types';
import finalQuestions2026Raw from './final-questions-2026.json';

export const FINAL_QUESTIONS_2026 = finalQuestions2026Raw as Record<string, Question[]>;

export const NEW_FINAL_QUESTIONS: Record<string, Question[]> = {
  python: [
    {
      id: 'fin-py-1',
      module: '5.3',
      kind: 'Kod çıktısı',
      difficultyLevel: 'orta',
      objective: 'Koşullu liste üreteci ile gelir ve vergi hesaplaması yapabilme',
      sourceId: 'python-official-tutorial',
      verified: true,
      q: 'Bir otelde oda fiyatları odalar = [1200, 1500, 1800] olarak tutuluyor.\nBu kod çalıştırıldığında ekrana ne yazar?\nodalar = [1200, 1500, 1800]\ntoplam = sum(f * 1.10 for f in odalar if f >= 1500)\nprint(round(toplam, 2))',
      opts: ['3300.0', '3630.0', '4950.0', '1650.0', '4500.0'],
      correct: 1,
      explanation: 'Koşul f >= 1500 yalnızca 1500 ve 1800 fiyatlarını seçer. Her birine %10 vergi eklenince 1650.0 + 1980.0 = 3630.0 elde edilir.',
      wrongReasons: [
        '3300.0 vergi çarpanı (1.10) uygulanmadan elde edilen toplamdır.',
        'Doğru yanıt.',
        '4950.0 tüm odaların (1200 dahil) %10 vergili toplamıdır.',
        '1650.0 yalnızca ilk uygun odanın vergili fiyatıdır.',
        '4500.0 vergisiz tüm odaların toplamıdır.',
      ],
    },
    {
      id: 'fin-py-2',
      module: '3.4',
      kind: 'Kod çıktısı',
      difficultyLevel: 'orta',
      objective: 'Sayaç, birikimli toplam ve break ile stok sınırı kontrolü',
      sourceId: 'openstax-python',
      verified: true,
      q: 'Bir deponun stoğu 100 adettir. Aşağıdaki Python kodu çalıştırıldığında toplam_satis değeri kaç olur?\nstok = 100\nsatis = [25, 40, 20, 30]\ntoplam_satis = 0\nfor s in satis:\n    if toplam_satis + s > stok:\n        break\n    toplam_satis += s\nprint(toplam_satis)',
      opts: ['65', '85', '100', '115', '30'],
      correct: 1,
      explanation: 'İlk üç adımda toplam_satis sırasıyla 25, 65 ve 85 olur. 4. adımda 85 + 30 = 115 > 100 olduğu için break çalışır ve döngü durur; sonuç 85 yazdırılır.',
      wrongReasons: [
        '65 ikinci adımdaki ara toplamdır.',
        'Doğru yanıt.',
        '100 stok üst sınırıdır, satış toplamı tam 100 olmamıştır.',
        '115 break koşulu olmasaydı elde edilecek değerdir.',
        '30 döngüyü kıran son sipariş miktarıdır.',
      ],
    },
    {
      id: 'fin-py-3',
      module: '5.1',
      kind: 'Kod çıktısı',
      difficultyLevel: 'ileri',
      objective: 'İç içe listelerde (2B matris) doluluk ve boş oda sayma',
      sourceId: 'python-official-tutorial',
      verified: true,
      q: 'Bir butik otelin iki katındaki oda doluluk durumu (1=dolu, 0=boş) iç içe listeyle modellenmiştir. Çıktı nedir?\ndoluluk = [[1, 0, 1], [1, 1, 0]]\nbos = sum(1 for kat in doluluk for oda in kat if oda == 0)\nprint(bos)',
      opts: ['1', '2', '3', '4', '6'],
      correct: 1,
      explanation: 'İlk katta 1 adet 0, ikinci katta 1 adet 0 vardır. İç içe üreteç tüm katları gezip 0 olanları sayar ve 2 yazdırır.',
      wrongReasons: [
        '1 yalnızca tek bir kattaki boş oda sayısıdır.',
        'Doğru yanıt.',
        '3 dolu oda sayısını değil, hatalı sayımı ifade eder.',
        '4 dolu (1) oda sayısıdır.',
        '6 toplam oda sayısıdır.',
      ],
    },
    {
      id: 'fin-py-4',
      module: '4.2',
      kind: 'Kod çıktısı',
      difficultyLevel: 'temel',
      objective: 'Varsayılan parametreli fonksiyonlarda argüman ezme davranışı',
      sourceId: 'abp-yze105u',
      verified: true,
      q: 'Oda faturalandırması için yazılan bu fonksiyonun çıktısı nedir?\ndef hesapla(tutar, indirim=0.10):\n    return round(tutar * (1 - indirim), 2)\nprint(hesapla(2000), hesapla(2000, 0.25))',
      opts: ['1800.0 1800.0', '2000.0 1500.0', '1800.0 1500.0', '200.0 500.0', '1900.0 1750.0'],
      correct: 2,
      explanation: 'İlk çağrıda indirim verilmediği için varsayılan 0.10 uygulanır (1800.0). İkinci çağrıda 0.25 geçildiği için %25 indirim uygulanır (1500.0).',
      wrongReasons: [
        'İkinci çağrı varsayılanı ezdiği için 1800.0 vermez.',
        'İlk çağrıda %10 indirim uygulanır, 2000.0 kalmaz.',
        'Doğru yanıt.',
        '200.0 ve 500.0 indirim tutarlarıdır, kalan tutar değildir.',
        'Yanlış yüzde hesabıdır.',
      ],
    },
    {
      id: 'fin-py-5',
      module: '8.3',
      kind: 'Kod çıktısı',
      difficultyLevel: 'ileri',
      objective: 'Özel __len__ metodunun len() yerleşik fonksiyonu ile ilişkisi',
      sourceId: 'python-pep8',
      verified: true,
      q: 'Bir rezervasyon listesi sınıfı len() ile sorgulandığında kayıt sayısını döndürecektir. Çıktı nedir?\nclass RezervasyonListesi:\n    def __init__(self, kayitlar):\n        self.kayitlar = list(kayitlar)\n    def __len__(self):\n        return len(self.kayitlar)\nr = RezervasyonListesi(["A101", "B204", "C305"])\nprint(len(r))',
      opts: ['0', '1', '3', 'TypeError', 'None'],
      correct: 2,
      explanation: 'len(r) çağrısı sınıfın __len__ özel metodunu tetikler; içerideki 3 elemanlı listenin uzunluğu 3 olarak döndürülür.',
      wrongReasons: [
        'Liste boş değildir.',
        'Tek bir nesne değil içindeki liste uzunluğu döner.',
        'Doğru yanıt.',
        '__len__ tanımlı olduğu için TypeError oluşmaz.',
        '__len__ tam sayı (int) döndürür.',
      ],
    },
  ],
  math: [
    {
      id: 'fin-math-1',
      module: '3.3',
      kind: 'Matematiksel işlem',
      difficultyLevel: 'temel',
      objective: 'Doğrusal gelir ve maliyet fonksiyonlarından başabaş noktasını bulma',
      sourceId: 'abp-yze103u',
      verified: true,
      q: 'Bir otelde oda başına gelir R(x) = 2400x TL, toplam maliyet ise C(x) = 45000 + 900x TL’dir. Başabaş noktası (R(x) = C(x)) kaç oda satışında gerçekleşir?',
      opts: ['15', '20', '25', '30', '45'],
      correct: 3,
      explanation: '2400x = 45000 + 900x denkleminden 1500x = 45000 bulunur; x = 30 oda satışında gelir maliyete eşitlenir.',
      wrongReasons: [
        '15 odada maliyet gelirden büyüktür.',
        '20 odada zarar sürer.',
        '25 odada 37500 < 67500 olur.',
        'Doğru yanıt.',
        '45 sabit maliyetin binlik katsayısıdır.',
      ],
    },
    {
      id: 'fin-math-2',
      module: '3.2',
      kind: 'Matematiksel işlem',
      difficultyLevel: 'orta',
      objective: 'Bileşke ve ters fonksiyon uygulamaları',
      sourceId: 'khan-linalg',
      verified: true,
      q: 'Dinamik oda fiyatlamasında sezon çarpanı f(x) = 1,2x ve erken rezervasyon indirimi g(x) = x − 300 fonksiyonuyla veriliyor. Taban fiyatı 2500 TL olan bir oda için g(f(2500)) kaç TL olur?',
      opts: ['2200', '2640', '2700', '3000', '3300'],
      correct: 2,
      explanation: 'Önce içteki f(2500) = 1,2 × 2500 = 3000 hesaplanır. Ardından g(3000) = 3000 − 300 = 2700 TL bulunur.',
      wrongReasons: [
        '2200 doğrudan 2500 − 300 sonucudur (f uygulanmamıştır).',
        '2640 ters sırayla f(g(2500)) = 1,2 × 2200 sonucudur!',
        'Doğru yanıt.',
        '3000 yalnızca f(2500) ara sonucudur.',
        '3300 toplama hatasıdır.',
      ],
    },
    {
      id: 'fin-math-3',
      module: '5.3',
      kind: 'Matematiksel işlem',
      difficultyLevel: 'orta',
      objective: '2x2 matrisin determinantını hesaplayabilme',
      sourceId: 'mit-1806-linalg',
      verified: true,
      q: 'Bir rezervasyon dönüşüm matrisi A = [[5, 2], [3, 4]] olarak verilmiştir. det(A) değeri kaçtır?',
      opts: ['6', '14', '20', '26', '−14'],
      correct: 1,
      explanation: '2×2 matriste det(A) = ad − bc = 5·4 − 2·3 = 20 − 6 = 14 bulunur.',
      wrongReasons: [
        '6 yalnızca yan köşegen çarpımıdır.',
        'Doğru yanıt.',
        '20 yalnızca ana köşegen çarpımıdır.',
        '26 çıkarma yerine toplama yapılmasıdır.',
        '−14 işaret ters çevirme hatasıdır.',
      ],
    },
    {
      id: 'fin-math-4',
      module: '7.4',
      kind: 'Matematiksel işlem',
      difficultyLevel: 'ileri',
      objective: 'Birinci türev yardımıyla marjinal gelir ve maksimum noktası bulma',
      sourceId: 'openstax-calc1',
      verified: true,
      q: 'Bir turizm paketinin toplam gelir fonksiyonu R(q) = −2q² + 120q (bin TL) olarak modellenmiştir. Geliri maksimum yapan q değeri ve q=15 noktasındaki marjinal gelir R′(15) nedir?',
      opts: ['q=30, R′(15)=60', 'q=60, R′(15)=30', 'q=30, R′(15)=−60', 'q=15, R′(15)=0', 'q=20, R′(15)=40'],
      correct: 0,
      explanation: 'R′(q) = −4q + 120’dir. R′(q) = 0 için q = 30 maksimum noktasıdır. q = 15 için R′(15) = −4(15) + 120 = 60 bulunur.',
      wrongReasons: [
        'Doğru yanıt.',
        'q=60 türevi sıfırlamaz.',
        'R′(15) pozitiftir çünkü 15 < 30 iken gelir hâlâ artmaktadır.',
        '15 noktasında türev sıfır değildir.',
        'Hatalı türev katsayısı.',
      ],
    },
    {
      id: 'fin-math-5',
      module: '7.5',
      kind: 'Matematiksel işlem',
      difficultyLevel: 'ileri',
      objective: 'Gradyan inişi ağırlık güncelleme adımını hesaplama',
      sourceId: 'abp-yze103u',
      verified: true,
      q: 'Kayıp fonksiyonu L(w) = (w − 4)² için başlangıç ağırlığı w = 10 ve öğrenme oranı η = 0,1 seçilmiştir. Tek bir gradyan inişi adımından sonra yeni w değeri kaç olur?',
      opts: ['7,6', '8,8', '9,4', '11,2', '6,0'],
      correct: 1,
      explanation: 'L′(w) = 2(w − 4) olduğundan w=10’da L′(10) = 12’dir. Güncelleme: w_yeni = 10 − 0,1 · 12 = 8,8.',
      wrongReasons: [
        '7,6 iki kat adım atılmasıdır.',
        'Doğru yanıt.',
        '9,4 türevdeki 2 çarpanının unutulmasıdır (10 − 0,1·6).',
        '11,2 eksi yerine artı yönünde gidilmesidir.',
        '6,0 w − 4 farkıdır.',
      ],
    },
  ],
  algorithms: [
    {
      id: 'fin-alg-1',
      module: '5.1',
      kind: 'Algoritma yorumlama',
      difficultyLevel: 'temel',
      objective: 'Big-O zaman karmaşıklığı sıralamasını yorumlama',
      sourceId: 'abp-bil113u',
      verified: true,
      q: 'Büyük otel rezervasyon verilerinde arama yapan 5 algoritmanın karmaşıklıkları aşağıdadır. Girdi boyutu n çok büyüdüğünde en hızlıdan en yavaşa doğru sıralama hangi şıkta doğru başlamıştır?',
      opts: ['O(1) < O(log n) < O(n) < O(n log n) < O(n²)', 'O(log n) < O(1) < O(n) < O(n²) < O(n log n)', 'O(n) < O(log n) < O(1) < O(n log n) < O(n²)', 'O(1) < O(n) < O(log n) < O(n²) < O(n log n)', 'O(n²) < O(n log n) < O(n) < O(log n) < O(1)'],
      correct: 0,
      explanation: 'Sabit zaman O(1) en hızlıdır; ardından logaritmik O(log n), doğrusal O(n), doğrusal-logaritmik O(n log n) ve karesel O(n²) gelir.',
      wrongReasons: [
        'Doğru yanıt.',
        'O(log n) sabit zamandan yavaş, O(n²) ise O(n log n)’den yavaştır.',
        'O(1) doğrusal zamandan hızlıdır.',
        'O(log n) her zaman O(n)’den küçük büyür.',
        'Sıralama tamamen terstir.',
      ],
    },
    {
      id: 'fin-alg-2',
      module: '6.5',
      kind: 'Algoritma adımları',
      difficultyLevel: 'orta',
      objective: 'İkili arama (Binary Search) karşılaştırma sayısını bulma',
      sourceId: 'khan-algorithms',
      verified: true,
      q: 'Artan sırada tutulmuş 1024 odalı bir otel fiyat listesinde ikili arama (Binary Search) en kötü durumda yaklaşık kaç karşılaştırmada aranan odayı bulur veya olmadığını söyler?',
      opts: ['2', '10–11', '128', '512', '1024'],
      correct: 1,
      explanation: 'İkili arama her adımda arama alanını yarıya böler. log₂(1024) = 10 olduğundan en kötü durumda 10–11 adımda sonuca ulaşır.',
      wrongReasons: [
        '2 adım yalnızca 3–4 elemanlı dizilerde yeterlidir.',
        'Doğru yanıt.',
        '128 adım doğrusal taramanın bir bölümüdür.',
        '512 ortalama doğrusal arama adımıdır.',
        '1024 en kötü durum doğrusal arama adımıdır.',
      ],
    },
    {
      id: 'fin-alg-3',
      module: '6.3',
      kind: 'Algoritma karşılaştırma',
      difficultyLevel: 'orta',
      objective: 'Merge Sort ve Quick Sort karmaşıklık farkını bilme',
      sourceId: 'mit-6006-algo',
      verified: true,
      q: 'En kötü durumda (worst-case) bile O(n log n) zaman karmaşıklığı garantisi veren kararlı (stable) sıralama algoritması hangisidir?',
      opts: ['Bubble Sort', 'Selection Sort', 'Merge Sort', 'Quick Sort', 'Insertion Sort'],
      correct: 2,
      explanation: 'Merge Sort böl-ve-fethet yaklaşımıyla her durumda O(n log n) garantisi verir ve eşit elemanların sırasını korur (kararlıdır).',
      wrongReasons: [
        'Bubble Sort en kötü O(n²)’dir.',
        'Selection Sort en kötü O(n²) ve kararsızdır.',
        'Doğru yanıt.',
        'Quick Sort ortalama O(n log n) olsa da en kötü durumda O(n²)’ye düşer.',
        'Insertion Sort en kötü O(n²)’dir.',
      ],
    },
    {
      id: 'fin-alg-4',
      module: '4.4',
      kind: 'Kod/Algoritma izleme',
      difficultyLevel: 'temel',
      objective: 'Birikimli toplam ve döngü durma koşulunu izleme',
      sourceId: 'abp-bil113u',
      verified: true,
      q: 'Bir sözde kodda toplam = 0, i = 1 başlıyor. "i <= 4 iken toplam ← toplam + i*10; i ← i + 1" adımları çalıştırıldığında son toplam kaç olur?',
      opts: ['40', '60', '100', '120', '150'],
      correct: 2,
      explanation: 'i değerleri 1, 2, 3, 4 olur. Eklenenler 10 + 20 + 30 + 40 = 100’dür.',
      wrongReasons: [
        '40 yalnızca son adımın eklentisidir.',
        '60 i < 4 olsaydı çıkacak sonuçtur.',
        'Doğru yanıt.',
        '120 yanlış adım sayısı hesabıdır.',
        '150 i <= 5 olsaydı çıkacak sonuçtur.',
      ],
    },
    {
      id: 'fin-alg-5',
      module: '1.5',
      kind: 'Kavram karşılaştırma',
      difficultyLevel: 'ileri',
      objective: 'Dinamik programlama ile açgözlü yaklaşım farkını ayırt etme',
      sourceId: 'mit-6006-algo',
      verified: true,
      q: 'Bir otel zinciri belirli tarihlerde çakışan grup rezervasyonlarından maksimum toplam geliri seçmek istiyor. Her adımda yalnızca o an en yüksek ücretli odayı seçmek bazen en iyi toplamı vermeyebilir; tüm alt problemlerin çözümlerini saklayıp en iyi birleşimi bulan yaklaşım hangisidir?',
      opts: ['Kaba güç (Brute force)', 'Dinamik programlama', 'Rastgele örnekleme', 'Doğrusal arama', 'Kabarcık sıralama'],
      correct: 1,
      explanation: 'Dinamik programlama, örtüşen alt problemlerin sonuçlarını saklayarak (memoizasyon/tablolama) global optimumu garanti eder.',
      wrongReasons: [
        'Kaba güç alt çözümleri saklamaz, üstel maliyetlidir.',
        'Doğru yanıt.',
        'Rastgele örnekleme optimum garantisi vermez.',
        'Doğrusal arama bir optimizasyon yöntemi değildir.',
        'Kabarcık sıralama yalnızca sıralama yapar.',
      ],
    },
  ],
  structures: [
    {
      id: 'fin-str-1',
      module: '3.1',
      kind: 'Veri yapısı seçimi',
      difficultyLevel: 'temel',
      objective: 'LIFO (Yığın) ve FIFO (Kuyruk) kullanım alanlarını ayırt etme',
      sourceId: 'abp-bil207u',
      verified: true,
      q: 'Bir rezervasyon uygulamasında kullanıcının yaptığı son işlemi geri alabilmesi (Undo) için hangi veri yapısı en uygundur?',
      opts: ['FIFO Kuyruk', 'Yığın (Stack · LIFO)', 'Tek yönlü bağlı liste sonu', 'Dairesel kuyruk', 'Yönsüz graf'],
      correct: 1,
      explanation: 'Geri alma (Undo) işleminde en son yapılan değişiklik ilk geri alınmalıdır; bu da Son Giren İlk Çıkar (LIFO) prensibiyle çalışan Yığın (Stack) yapısıdır.',
      wrongReasons: [
        'FIFO ilk yapılan işlemi çıkarır.',
        'Doğru yanıt.',
        'Tek yönlü bağlı listenin sonundan silme verimli değildir.',
        'Dairesel kuyruk FIFO mantığıyla çalışır.',
        'Graf ağ ilişkileri içindir.',
      ],
    },
    {
      id: 'fin-str-2',
      module: '6.3',
      kind: 'Veri yapısı işlemi',
      difficultyLevel: 'orta',
      objective: 'Tek yönlü bağlı listede düğüm silme işlemini izleme',
      sourceId: 'stanford-cs106b',
      verified: true,
      q: 'Başlangıçta A → B → C → D şeklinde kurulu tek yönlü bağlı listeden B düğümü silinmek isteniyor. A düğümünün yeni bağlantısı nasıl olmalıdır?',
      opts: ['A.next = null', 'A.next = B', 'A.next = C', 'A.next = D', 'C.next = A'],
      correct: 2,
      explanation: 'B düğümünü aradan çıkarmak için önceki düğüm olan A’nın sonraki işaretçisi B’nin sonrasındaki C’ye (A.next = B.next = C) bağlanır.',
      wrongReasons: [
        'A.next = null C ve D düğümlerini de koparır.',
        'A.next = B listeyi değiştirmez.',
        'Doğru yanıt.',
        'A.next = D C düğümünü de siler.',
        'C.next = A döngü oluşturur.',
      ],
    },
    {
      id: 'fin-str-3',
      module: '7.6',
      kind: 'Ağaç yorumlama',
      difficultyLevel: 'orta',
      objective: 'İkili Arama Ağacında (BST) Inorder gezinme sonucunu bulma',
      sourceId: 'stanford-cs106b',
      verified: true,
      q: 'Kökünde 50, sol çocuğunda 30 (30’un çocukları 20 ve 40), sağ çocuğunda 70 bulunan bir İkili Arama Ağacında (BST) Inorder (Sol-Kök-Sağ) gezinme hangi sırayı üretir?',
      opts: ['50, 30, 20, 40, 70', '20, 40, 30, 70, 50', '20, 30, 40, 50, 70', '70, 50, 40, 30, 20', '30, 20, 40, 50, 70'],
      correct: 2,
      explanation: 'BST’de Inorder gezinme (Sol-Kök-Sağ) her zaman düğümleri küçükten büyüğe sıralı verir: 20, 30, 40, 50, 70.',
      wrongReasons: [
        '50, 30, 20, 40, 70 Preorder (Kök-Sol-Sağ) sırasıdır.',
        '20, 40, 30, 70, 50 Postorder (Sol-Sağ-Kök) sırasıdır.',
        'Doğru yanıt.',
        'Büyükten küçüğe ters sıradır.',
        'Kökten başlamadan hatalı sıradır.',
      ],
    },
    {
      id: 'fin-str-4',
      module: '2.3',
      kind: 'Performans karşılaştırma',
      difficultyLevel: 'ileri',
      objective: 'Hash Tablosu ve Bağlı Liste arama maliyetini karşılaştırma',
      sourceId: 'python-datastructures',
      verified: true,
      q: 'Milyonlarca oda rezervasyonunu "rezervasyon_kodu" anahtarıyla ortalama O(1) sürede bulmak isteyen bir sistemde hangi veri yapısı tercih edilmelidir?',
      opts: ['Sırasız tek bağlı liste', 'Özetleme (Hash) Tablosu / Sözlük', 'Yığın (Stack)', 'Kuyruk (Queue)', 'Tam graf'],
      correct: 1,
      explanation: 'Hash tablosu (C# Dictionary / Python dict), anahtarı doğrudan bellek indeksine dönüştürdüğü için ortalama O(1) arama hızı sunar.',
      wrongReasons: [
        'Bağlı listede arama O(n)’dir.',
        'Doğru yanıt.',
        'Yığın yalnızca en üst elemana O(1) erişir.',
        'Kuyruk yalnızca baş/son elemana erişir.',
        'Graf arama amaçlı anahtar-değer deposu değildir.',
      ],
    },
    {
      id: 'fin-str-5',
      module: '8.5',
      kind: 'Graf yorumlama',
      difficultyLevel: 'ileri',
      objective: 'En kısa yol ve BFS kullanımını ayırt etme',
      sourceId: 'abp-bil207u',
      verified: true,
      q: 'Ağırlıksız (tüm kenarları eşit maliyetli) bir ulaşım grafında başlangıç durağından diğer duraklara en az aktarmayla (en kısa yol) ulaşmak için hangi gezinme algoritması kullanılır?',
      opts: ['Derinlik Öncelikli Arama (DFS)', 'Genişlik Öncelikli Arama (BFS)', 'Postorder Gezinme', 'Kabarcık Sıralama', 'İkili Arama'],
      correct: 1,
      explanation: 'BFS grafı kuyruk (FIFO) kullanarak katman katman taradığı için ağırlıksız graflarda en az kenarlı (en kısa) yolu garanti eder.',
      wrongReasons: [
        'DFS bir dalda en derine indiği için ilk bulduğu yol en kısa olmayabilir.',
        'Doğru yanıt.',
        'Postorder ağaç gezinmesidir.',
        'Sıralama algoritmasıdır.',
        'Sıralı dizilerde arama yapar.',
      ],
    },
  ],
  ai: [
    {
      id: 'fin-ai-1',
      module: '5.1',
      kind: 'Senaryo yorumlama',
      difficultyLevel: 'temel',
      objective: 'Denetimli sınıflandırma ve regresyon ayrımını yapabilme',
      sourceId: 'google-ml-intro',
      verified: true,
      q: 'Bir otel yönetim sistemi geçmiş verilere bakarak bir rezervasyonun "iptal edilecek / edilmeyecek" şeklinde iki sınıftan hangisine düşeceğini tahmin etmek istiyor. Bu hangi makine öğrenmesi görevidir?',
      opts: ['Denetimli sınıflandırma', 'Denetimli regresyon', 'Denetimsiz kümeleme', 'Boyut indirgeme', 'Pekiştirmeli oyunlaştırma'],
      correct: 0,
      explanation: 'Geçmiş etiketli verilerden kesikli bir kategori ("iptal" / "kalacak") tahmin edildiği için denetimli sınıflandırma görevidir.',
      wrongReasons: [
        'Doğru yanıt.',
        'Regresyon sürekli sayısal değer (ör. oda fiyatı TL) tahmin eder.',
        'Kümelemede etiket yoktur.',
        'Boyut indirgeme öznitelik sayısını azaltır.',
        'Pekiştirmeli öğrenme ödül-ceza döngüsüyle ajan eğitir.',
      ],
    },
    {
      id: 'fin-ai-2',
      module: '5.1',
      kind: 'Metrik seçimi',
      difficultyLevel: 'orta',
      objective: 'Hata matrisinde Recall (Duyarlılık) ve Precision farkını yorumlama',
      sourceId: 'google-ml-intro',
      verified: true,
      q: 'Bir kredi kartı dolandırıcılık tespit modelinde gerçek bir dolandırıcılık işlemini kaçırmak (Yanlış Negatif / FN) bankaya çok büyük zarar veriyor. Hangi metriğin yüksek tutulması önceliklidir?',
      opts: ['Yanlış Negatif Oranı', 'Duyarlılık (Recall)', 'Eğitim süresi', 'Parametre sayısı', 'Veri boyutu'],
      correct: 1,
      explanation: 'Duyarlılık = TP / (TP + FN) formülüyle gerçek pozitiflerin yakalanma oranını ölçer; FN’yi düşürmek için Duyarlılık yükseltilir.',
      wrongReasons: [
        'Yanlış negatif oranı düşürülmek istenir, yükseltilmez.',
        'Doğru yanıt.',
        'Eğitim süresi modelin hata yakalama başarısını ölçmez.',
        'Parametre sayısı tek başına doğruluk göstergesi değildir.',
        'Veri boyutu performans metriği değildir.',
      ],
    },
    {
      id: 'fin-ai-3',
      module: '5.1',
      kind: 'Kavram yorumlama',
      difficultyLevel: 'orta',
      objective: 'Aşırı öğrenme (Overfitting) belirtisini tanıma',
      sourceId: 'mslearn-ai-fundamentals',
      verified: true,
      q: 'Bir talep tahmin modeli eğitim verisinde %99 doğruluk alırken, yeni (test) rezervasyon verilerinde %58 doğrulukta kalıyor. Bu durum hangi soruna işaret eder?',
      opts: ['Eksik öğrenme (Underfitting)', 'Aşırı öğrenme (Overfitting)', 'Veri şifreleme hatası', 'Sıfır bölme hatası', 'Etik şeffaflık'],
      correct: 1,
      explanation: 'Model eğitim verisindeki gürültüyü bile ezberleyip genelleme gücünü kaybettiğinde eğitim başarısı çok yüksek, test başarısı düşük olur; buna aşırı öğrenme (overfitting) denir.',
      wrongReasons: [
        'Eksik öğrenmede hem eğitim hem test başarısı düşük olur.',
        'Doğru yanıt.',
        'Şifreleme ile ilgisi yoktur.',
        'Çalışma zamanı hatası değildir.',
        'Etik bir terim değildir.',
      ],
    },
    {
      id: 'fin-ai-4',
      module: '6.5',
      kind: 'Etik ve denetim',
      difficultyLevel: 'temel',
      objective: 'Otomasyon yanlılığı ve insan denetimini ayırt etme',
      sourceId: 'stanford-cs221',
      verified: true,
      q: 'Bir insan kaynakları uzmanı, adayın portfolyosunu ve referanslarını hiç incelemeden yalnızca yapay zekâ puanlama aracının "reddet" önerisini onaylıyor. Bu davranış hangi risktir?',
      opts: ['Otomasyon yanlılığı (Automation bias)', 'Boyut laneti', 'Veri artırma', 'Gradyan kaybolması', 'Çapraz doğrulama'],
      correct: 0,
      explanation: 'İnsan karar vericinin otomatik sistem çıktısına eleştirel süzgeçten geçirmeden körü körüne güvenmesine otomasyon yanlılığı denir.',
      wrongReasons: [
        'Doğru yanıt.',
        'Boyut laneti çok özellikli uzaylarla ilgilidir.',
        'Veri artırma eğitim verisini çoğaltma tekniğidir.',
        'Gradyan kaybolması derin ağ eğitimi sorunudur.',
        'Çapraz doğrulama model değerlendirme yöntemidir.',
      ],
    },
    {
      id: 'fin-ai-5',
      module: '8.2',
      kind: 'Üretken YZ güvenliği',
      difficultyLevel: 'ileri',
      objective: 'Dil modellerinde halüsinasyon ve RAG / kaynak doğrulama ihtiyacını bilme',
      sourceId: 'ankara-ai-open',
      verified: true,
      q: 'Bir otel asistanı sohbet botu, gerçekte otelde bulunmayan "ücretsiz helikopter transferi" hizmetini varmış gibi kendinden emin biçimde müşteriye yazıyor. Üretken yapay zekâdaki bu olgu ve en etkili önlemlerden biri nedir?',
      opts: ['Aşırı uyum — öğrenme oranını artırmak', 'Halüsinasyon — yanıtları doğrulanmış bilgi tabanına (RAG) dayandırmak', 'Eksik eğitim — tüm veriyi silmek', 'Kümeleme — k değerini düşürmek', 'Normalizasyon — tüm metinleri büyük harf yapmak'],
      correct: 1,
      explanation: 'Modelin gerçekte olmayan bilgiyi uydurmasına halüsinasyon denir; bunu azaltmak için modeli kurumun doğrulanmış belgelerine (RAG) dayandırmak gerekir.',
      wrongReasons: [
        'Aşırı uyum sınıflandırma/regresyon ezberidir.',
        'Doğru yanıt.',
        'Veriyi silmek sorunu çözmez.',
        'Kümeleme denetimsiz öğrenmedir.',
        'Büyük harf dönüşümü doğruluğu artırmaz.',
      ],
    },
  ],
};

type Diff = 'temel' | 'orta' | 'ileri';

function hashString(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let s = seed >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function resolveDifficulty(q: Question): Diff {
  if (q.difficultyLevel === 'temel' || q.difficultyLevel === 'orta' || q.difficultyLevel === 'ileri') {
    return q.difficultyLevel;
  }
  const k = q.kind.toLowerCase();
  if (k.includes('kavram') || k.includes('bilgi') || k.includes('tanım')) return 'temel';
  if (k.includes('senaryo') || k.includes('hata') || k.includes('karmaşıklık') || k.includes('sınav')) return 'ileri';
  return 'orta';
}

function shuffleQuestionOptions(q: Question, presetId: string): Question {
  const order = seededShuffle(q.opts.map((_, i) => i), hashString(`${presetId}:${q.id}`));
  return {
    ...q,
    difficultyLevel: resolveDifficulty(q),
    opts: order.map(i => q.opts[i]),
    correct: order.indexOf(q.correct),
    wrongReasons: q.wrongReasons ? order.map(i => q.wrongReasons![i]) : undefined,
    originalOptions: order,
  };
}

function isStrictMcq(q: Question): boolean {
  return !q.exercise && Array.isArray(q.opts) && q.opts.length === 5;
}

export function getFinalExamPresets(course: Course): FinalExamPreset[] {
  const units = course.units ?? [];
  if (!units.length) return [];

  // Combine unit banks + course examPractice (strictly 5-option MCQs, deduplicated by id)
  const poolMap = new Map<string, Question>();
  const prioritySources = [
    ...(FINAL_QUESTIONS_2026[course.id] ?? []),
    ...(NEW_FINAL_QUESTIONS[course.id] ?? []),
    ...units.flatMap(u => u.bank),
    ...(course.examPractice ?? []),
  ];
  for (const q of prioritySources) {
    if (!isStrictMcq(q)) continue;
    if (!poolMap.has(q.id)) poolMap.set(q.id, q);
  }
  const allMcqs = Array.from(poolMap.values());

  const usedIds = new Set<string>();

  const specs: Array<{
    id: string;
    title: string;
    focus: string;
    seed: number;
    unitTargets: Record<number, number>;
    preferTag?: (q: Question) => number;
  }> = [
    {
      id: `${course.id}-final-1`,
      title: 'Final Denemesi 1 · Genel Prova (1–8. Üniteler)',
      focus: 'Tüm 8 üniteden dengeli kapsam (geçici eşit ağırlık) · 20 soru · 30 dk · 4 yanlış 1 doğru',
      seed: 1101,
      unitTargets: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3 },
      preferTag: q => (q.origin === 'v2.2-final-bank' ? 2 : 1),
    },
    {
      id: `${course.id}-final-2`,
      title: 'Final Denemesi 2 · İleri Ünite Odaklı (5–8 Ağırlıklı)',
      focus: 'Geçici kapsam (resmi e-Kampüs ünite ağırlıkları giriş arkasında): %80 Ünite 5–8 · 20 soru · 30 dk',
      seed: 2202,
      unitTargets: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 4, 6: 4, 7: 4, 8: 4 },
      preferTag: q => (q.origin === 'v2.2-final-bank' ? 3 : 1),
    },
    {
      id: `${course.id}-final-3`,
      title: 'Final Denemesi 3 · Senaryo ve Uygulama',
      focus: 'Gerçek kod, matematik ve vaka senaryoları (1–8. üniteler) · 20 soru · 30 dk',
      seed: 3303,
      unitTargets: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3 },
      preferTag: q => (q.kind.includes('Senaryo') || q.kind.includes('Kod') || q.kind.includes('Matematik') || q.id.startsWith('fin-') ? 3 : 1),
    },
    {
      id: `${course.id}-final-4`,
      title: 'Final Denemesi 4 · Zorluk Dengeli Simülasyon',
      focus: '6 temel / 9 orta / 5 ileri zorluk dengeli genel prova · 20 soru · 30 dk',
      seed: 4404,
      unitTargets: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3 },
      preferTag: q => (q.origin === 'v2.2-final-bank' ? 2 : 1),
    },
    {
      id: `${course.id}-final-5`,
      title: 'Final Denemesi 5 · Son Tekrar ve Hız',
      focus: 'Kavram tuzakları ve hızlı tekrar (1–8. üniteler) · 20 soru · 30 dk',
      seed: 5505,
      unitTargets: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3 },
      preferTag: q => (q.kind.includes('Hata') || q.kind.includes('karşılaştırma') || q.kind.includes('Sınav') ? 3 : 1),
    },
  ];

  return specs.map(spec => {
    const diffNeed: Record<Diff, number> = { temel: 6, orta: 9, ileri: 5 };
    const selected: Question[] = [];
    const unitList = [1, 2, 3, 4, 5, 6, 7, 8];

    // Step 1: Pick questions per unit trying to satisfy both unitTargets and diffNeed
    const unitBuckets = new Map<number, Question[]>();
    for (const u of unitList) {
      const candidates = seededShuffle(
        allMcqs.filter(q => !usedIds.has(q.id) && Number(q.module.split('.')[0]) === u),
        spec.seed + u * 31
      ).sort((a, b) => (spec.preferTag ? spec.preferTag(b) - spec.preferTag(a) : 0));
      unitBuckets.set(u, candidates);
    }

    // First pass: satisfy unitTargets while respecting diffNeed
    for (const u of unitList) {
      const target = spec.unitTargets[u] ?? 0;
      const bucket = unitBuckets.get(u) ?? [];
      let pickedForUnit = 0;
      // Prefer diffs that still have high remaining quota
      const sortedDiffs = (['ileri', 'orta', 'temel'] as Diff[]).sort((a, b) => diffNeed[b] - diffNeed[a]);
      for (const d of sortedDiffs) {
        for (const q of bucket) {
          if (pickedForUnit >= target) break;
          if (usedIds.has(q.id)) continue;
          if (resolveDifficulty(q) === d && diffNeed[d] > 0) {
            selected.push(q);
            usedIds.add(q.id);
            diffNeed[d]--;
            pickedForUnit++;
          }
        }
      }
      // If diffNeed couldn't be matched inside this unit, fill remaining unit target with any unused in unit
      for (const q of bucket) {
        if (pickedForUnit >= target) break;
        if (usedIds.has(q.id)) continue;
        const d = resolveDifficulty(q);
        selected.push(q);
        usedIds.add(q.id);
        diffNeed[d]--;
        pickedForUnit++;
      }
    }

    // Step 2: Rebalance difficulty if any bucket went negative/positive while keeping all 8 units covered
    const countDiff = (d: Diff) => selected.filter(q => resolveDifficulty(q) === d).length;
    const targetDiff: Record<Diff, number> = { temel: 6, orta: 9, ileri: 5 };

    for (let pass = 0; pass < 40; pass++) {
      const over = (['temel', 'orta', 'ileri'] as Diff[]).find(d => countDiff(d) > targetDiff[d]);
      const under = (['temel', 'orta', 'ileri'] as Diff[]).find(d => countDiff(d) < targetDiff[d]);
      if (!over || !under) break;

      // Try swapping an 'over' question in selected (preferring units with >1 question) with an 'under' unused question
      const unitCounts = new Map<number, number>();
      for (const q of selected) {
        const u = Number(q.module.split('.')[0]);
        unitCounts.set(u, (unitCounts.get(u) ?? 0) + 1);
      }

      const swapIdx = selected.findIndex(q => resolveDifficulty(q) === over && (unitCounts.get(Number(q.module.split('.')[0])) ?? 0) > 1);
      if (swapIdx === -1) break;
      const oldQ = selected[swapIdx];
      const oldUnit = Number(oldQ.module.split('.')[0]);

      const replacement =
        allMcqs.find(q => !usedIds.has(q.id) && resolveDifficulty(q) === under && Number(q.module.split('.')[0]) === oldUnit) ??
        allMcqs.find(q => !usedIds.has(q.id) && resolveDifficulty(q) === under);

      if (!replacement) break;
      usedIds.delete(oldQ.id);
      usedIds.add(replacement.id);
      selected[swapIdx] = replacement;
    }

    const ordered = seededShuffle(selected, spec.seed + 999).map(q => shuffleQuestionOptions(q, spec.id));

    return {
      id: spec.id,
      courseId: course.id,
      title: spec.title,
      focus: spec.focus,
      minutes: 30,
      penalty: 0.25,
      questions: ordered,
    };
  });
}
