# Modül Bazlı Görsel Kapsama Raporu (`MODULE_VISUAL_COVERAGE.md`)

Bu rapor, `aof-akademi` v0.3.0 sürümündeki **5 ders / 40 ünite / 220 konu modülünün** tamamının etkileşimli görsel eşlemesini kaynak kodundan (`getLessonGuide`, `hasConceptVisual`, `studyVisualModuleFor`) otomatik olarak doğrular.

## Ders Bazlı Özet

| Ders | Ünite | Modül | Etkileşimli `GuideVisual` | Ek `StudyVisual` / `ConceptVisual` | Kapsam |
|---|---:|---:|---:|---:|---:|
| Python ile Programlama | 8 | 59 | 59 (%100) | 2 | %100 |
| Algoritmalar | 8 | 40 | 40 (%100) | 5 | %100 |
| Veri Yapıları | 8 | 41 | 41 (%100) | 9 | %100 |
| Yapay Zekâ için Matematik | 8 | 40 | 40 (%100) | 7 | %100 |
| Yapay Zekâya Giriş | 8 | 40 | 40 (%100) | 4 | %100 |
| **Toplam** | **40** | **220** | **220 (%100)** | **27** | **%100** |

## Python ile Programlama (`python`)

| Modül | Konu Başlığı | `GuideVisual` Türü | Ek Simülasyon |
|---|---|---|---|
| 1.1 | Programlama ve Python’un yeri | `io-flow` | — |
| 1.2 | Kurulum, PATH ve geliştirme ortamları | `io-flow` | — |
| 1.3 | İlk program ve CPython | `io-flow` | — |
| 1.4 | Sanal ortam ve paket yönetimi | `io-flow` | — |
| 1.5 | Diller, Python felsefesi ve PEP belgeleri | `io-flow` | — |
| 1.6 | Yorumlayıcı, REPL ve IDE ayrıntıları | `io-flow` | — |
| 1.7 | Sanal ortam, pip ve bağımlılık döngüsü | `io-flow` | — |
| 2.1 | Değişkenler ve atama | `io-flow` | — |
| 2.2 | Sayısal tipler ve aritmetik | `io-flow` | — |
| 2.3 | String ve metin işlemleri | `io-flow` | — |
| 2.4 | Mantıksal ifadeler ve dönüşümler | `io-flow` | — |
| 2.5 | Girdi, çıktı ve biçimlendirme | `io-flow` | — |
| 2.6 | Atama, nesne kimliği ve dinamik tip | `python-copy` | — |
| 2.7 | Sayısal türler, hassasiyet ve operatörler | `io-flow` | — |
| 2.8 | String metotları, dilimleme ve girdi-çıktı | `io-flow` | — |
| 3.1 | Koşullu ifadeler ve girinti | `if-loop` | — |
| 3.2 | for, while ve döngü mantığı | `if-loop` | ConceptVisual |
| 3.3 | break, continue, loop-else ve pass | `if-loop` | — |
| 3.4 | Hata ayıklama ve akış izleme | `if-loop` | — |
| 3.5 | Koşul çeşitleri, ternary ve match-case | `if-loop` | — |
| 3.6 | range, enumerate ve döngü izleme | `if-loop` | — |
| 3.7 | break, continue, döngü else ve hata ayıklama | `if-loop` | — |
| 4.1 | Fonksiyon tanımı ve çağırma | `python-callstack` | — |
| 4.2 | Parametreler, argümanlar ve return | `python-callstack` | — |
| 4.3 | Kapsam, LEGB, global ve nonlocal | `python-callstack` | — |
| 4.4 | Lambda ve yüksek mertebeli fonksiyonlar | `python-callstack` | — |
| 4.5 | Modüller, paketler ve import | `python-callstack` | — |
| 4.6 | Docstring, help ve fonksiyon sözleşmesi | `python-callstack` | — |
| 4.7 | Parametre sırası, args ve değişebilir varsayılan | `python-callstack` | — |
| 4.8 | Kapsam, closure ve modül arama | `python-callstack` | — |
| 5.1 | Listeler ve demetler | `python-data` | ConceptVisual |
| 5.2 | Sözlükler ve kümeler | `python-data` | — |
| 5.3 | Comprehension ve üreteç ifadeleri | `python-data` | — |
| 5.4 | Dönüşüm, zip ve veri yapısı seçimi | `python-data` | — |
| 5.5 | Liste metotları, referans ve kopya | `python-copy` | — |
| 5.6 | Sözlük ve küme metotları | `python-data` | — |
| 5.7 | Comprehension, generator ve zip | `python-data` | — |
| 6.1 | Metin dosyaları ve with | `python-flow` | — |
| 6.2 | CSV ve JSON | `python-flow` | — |
| 6.3 | İstisna yönetimi | `python-flow` | — |
| 6.4 | datetime, random, os ve pathlib | `python-flow` | — |
| 6.5 | statistics ile temel veri analizi | `python-flow` | — |
| 6.6 | Dosya modları, encoding ve CSV ayrıntıları | `python-flow` | — |
| 6.7 | JSON ve istisna akışının ayrıntıları | `python-flow` | — |
| 6.8 | Standart kütüphane ve statistics ayrımları | `python-flow` | — |
| 7.1 | Sınıf ve nesne | `python-oop` | — |
| 7.2 | Özellikler, metotlar ve property | `python-oop` | — |
| 7.3 | Yapıcı, doğrulama ve alternatif yapıcı | `python-oop` | — |
| 7.4 | OOP ilkeleri, sınıf ve nesne kimliği | `python-oop` | — |
| 7.5 | Sınıf özellikleri, self, classmethod ve staticmethod | `python-oop` | — |
| 7.6 | Yapıcı, property ve alternatif yapıcı | `python-oop` | — |
| 8.1 | Kalıtım, super ve override | `python-oop` | — |
| 8.2 | Çok biçimlilik, duck typing ve soyut sınıflar | `python-oop` | — |
| 8.3 | Özel (dunder) metotlar | `python-oop` | — |
| 8.4 | Dataclass ve field | `python-oop` | — |
| 8.5 | Uçtan uca proje: geometri uygulaması | `python-oop` | — |
| 8.6 | Kalıtım, kompozisyon ve MRO | `python-oop` | — |
| 8.7 | Polimorfizm, Protocol ve özel metot sözleşmeleri | `python-oop` | — |
| 8.8 | Dataclass, field ve geometri uygulaması | `python-oop` | — |
## Algoritmalar (`algorithms`)

| Modül | Konu Başlığı | `GuideVisual` Türü | Ek Simülasyon |
|---|---|---|---|
| 1.1 | Algoritmanın kökeni ve özellikleri | `algo-flowchart` | — |
| 1.2 | Algoritma verimliliği ve arama motoru | `algo-flowchart` | — |
| 1.3 | Açgözlü, özyineleme ve kaba güç | `python-callstack` | — |
| 1.4 | Sıralama, gerileme ve böl-fethet | `algo-flowchart` | — |
| 1.5 | Dinamik programlama, hashing ve rastgelelik | `struct-hash` | ConceptVisual |
| 2.1 | Veri yapısının amacı ve sınıflandırılması | `struct-linear` | — |
| 2.2 | Boolean, sayılar ve karakter | `struct-linear` | — |
| 2.3 | Gösterge, referans ve dizi | `struct-linear` | — |
| 2.4 | Liste, yığın ve kuyruk | `struct-linear` | — |
| 2.5 | Ağaç, graf ve karmaşık yapılar | `algo-tree` | — |
| 3.1 | Program ve algoritma farkı | `algo-flowchart` | — |
| 3.2 | Program tasarımının aşamaları | `algo-flowchart` | — |
| 3.3 | Sözde kod ve metinsel gösterim | `algo-flowchart` | — |
| 3.4 | Akış şeması sembolleri | `algo-flowchart` | — |
| 3.5 | Girdi/çıktı, izleme ve örnek tasarım | `algo-flowchart` | — |
| 4.1 | Karşılaştırma ve mantıksal operatörler | `if-loop` | — |
| 4.2 | If, if-else ve çoklu seçim | `if-loop` | — |
| 4.3 | For, foreach ve sayaç | `if-loop` | — |
| 4.4 | While ve do-while | `if-loop` | — |
| 4.5 | İç içe döngü, break, continue | `if-loop` | — |
| 5.1 | Yürütme zamanı ve işlem modeli | `algo-bigo` | — |
| 5.2 | Alan karmaşıklığı ve durumlar | `algo-bigo` | — |
| 5.3 | Big O: üst sınır | `algo-bigo` | — |
| 5.4 | Big Omega ve Big Theta | `algo-bigo` | — |
| 5.5 | Büyüme sınıflarını ayırt etme | `algo-bigo` | — |
| 6.1 | Kabarcık, eklemeli ve seçmeli sıralama | `algo-sort` | StudyVisual |
| 6.2 | Kabuk, ağaç ve heap sıralama | `algo-sort` | — |
| 6.3 | Quick, Merge ve Radix sıralama | `algo-sort` | StudyVisual |
| 6.4 | Sıralama karşılaştırması | `algo-sort` | — |
| 6.5 | Doğrusal, ikili ve BST araması | `algo-search` | ConceptVisual |
| 7.1 | Liste işlemleri ve düğüm | `struct-linear` | — |
| 7.2 | Liste türleri | `struct-linear` | — |
| 7.3 | Ağaç terminolojisi | `algo-tree` | — |
| 7.4 | Ağaç türleri ve denge | `algo-tree` | — |
| 7.5 | Ağaç gezinmesi | `algo-tree` | StudyVisual |
| 8.1 | Makine öğrenmesi ve temel türler | `ai-learning` | — |
| 8.2 | Karar ağacı | `ai-learning` | — |
| 8.3 | Yapay sinir ağları | `ai-nn` | — |
| 8.4 | Genetik algoritmalar | `algo-flowchart` | — |
| 8.5 | Kriptografik algoritmalar | `algo-flowchart` | — |
## Veri Yapıları (`structures`)

| Modül | Konu Başlığı | `GuideVisual` Türü | Ek Simülasyon |
|---|---|---|---|
| 1.1 | Veri yapıları | `algo-flowchart` | — |
| 1.2 | Algoritma, akış şeması ve analizi | `algo-flowchart` | — |
| 1.3 | Büyük O notasyonu | `algo-bigo` | — |
| 1.4 | C# veri türleri ve bellek | `algo-flowchart` | — |
| 1.5 | Veri yapısı seçimi, soyutlama ve .NET | `algo-flowchart` | — |
| 1.6 | Algoritma analizi: büyüme ve sınama | `algo-bigo` | — |
| 2.1 | Dizi, sözlük, küme ve listeler | `python-data` | — |
| 2.2 | Dizi çeşitleri ve C# dizi metotları | `python-data` | — |
| 2.3 | Hashtable, Dictionary ve SortedDictionary | `struct-hash` | — |
| 2.4 | HashSet, SortedSet, ArrayList ve List<T> metotları | `struct-hash` | — |
| 3.1 | Yığın (Stack) yapısı | `struct-linear` | ConceptVisual |
| 3.2 | Kuyruk (Queue) yapısı | `struct-linear` | — |
| 3.3 | Stack metotları ve metni ters çevirme | `struct-linear` | — |
| 3.4 | İki kuyrukla eşleştirme ve tamponlama | `struct-linear` | — |
| 3.5 | Öncelikli kuyruk ve PQueue tasarımı | `struct-linear` | — |
| 4.1 | Sıralama algoritması nedir? | `algo-sort` | — |
| 4.2 | Temel sıralama algoritmaları | `algo-sort` | StudyVisual |
| 4.3 | Sıralama test düzeneği ve CArray | `algo-sort` | — |
| 4.4 | Bubble, Selection ve Insertion: adım adım | `algo-sort` | StudyVisual |
| 4.5 | Quick Sort: pivot, bölümleme ve maliyet | `algo-sort` | StudyVisual |
| 5.1 | Sıralı/ardışık arama (Linear Search) | `algo-search` | — |
| 5.2 | Aralıklı arama: ikili ve üçlü arama | `algo-search` | — |
| 5.3 | Özyinelemeli doğrusal arama | `algo-search` | — |
| 5.4 | İkili arama: sınırlar ve özyineleme | `algo-search` | — |
| 5.5 | Üçlü arama ve arama stratejisi seçimi | `algo-search` | — |
| 6.1 | Bağlantılı listeler | `struct-linear` | ConceptVisual |
| 6.2 | Bağlantılı listelerde farklı tasarımlar | `struct-linear` | — |
| 6.3 | Düğüm sınıfı, başlık ve tek yönlü liste işlemleri | `struct-linear` | — |
| 6.4 | ListIter sınıfı ve gezinme metotları | `struct-linear` | — |
| 6.5 | Yeni LinkedList tasarımı ve liste türlerinin karşılaştırması | `struct-linear` | — |
| 7.1 | Ağaç yapıları | `algo-tree` | — |
| 7.2 | İkili ağaçlar | `algo-tree` | — |
| 7.3 | İkili arama ağaçları (BST) | `algo-tree` | StudyVisual |
| 7.4 | AVL, Kırmızı-Siyah ve Splay ağaçları | `algo-tree` | — |
| 7.5 | Genel ağaç, B-Tree ve Treap | `algo-tree` | — |
| 7.6 | BST oluşturma, arama, silme ve gezinme | `algo-tree` | StudyVisual |
| 8.1 | Graf veri modeli | `struct-graph` | — |
| 8.2 | Graf algoritmaları: DFS ve BFS | `struct-graph` | StudyVisual |
| 8.3 | Alt graf, ağaç, orman, tam ve çoklu graf | `struct-graph` | — |
| 8.4 | Komşuluk, bitişiklik matrisleri ve graf ölçüleri | `struct-graph` | — |
| 8.5 | DFS ve BFS: ziyaret, kuyruk ve adım izleme | `struct-graph` | StudyVisual |
## Yapay Zekâ için Matematik (`math`)

| Modül | Konu Başlığı | `GuideVisual` Türü | Ek Simülasyon |
|---|---|---|---|
| 1.1 | Veri, model ve tahmin | `math-func` | — |
| 1.2 | Sayısal temsil: vektör ve matris | `math-vector` | — |
| 1.3 | Sayı kümeleri | `math-func` | — |
| 1.4 | İşlem önceliği, işaret ve mutlak değer | `math-func` | — |
| 1.5 | Üslü ve köklü ifadeler | `math-func` | — |
| 2.1 | Önermeler ve bağlaçlar | `math-logic` | — |
| 2.2 | Koşullu önerme ve doğruluk tablosu | `math-logic` | — |
| 2.3 | Totoloji, çelişki ve mantıksal denklik | `math-logic` | — |
| 2.4 | Kümeler ve küme işlemleri | `math-logic` | — |
| 2.5 | Kartezyen çarpım ve bağıntılar | `math-logic` | — |
| 3.1 | Fonksiyon, tanım ve görüntü kümesi | `math-func` | — |
| 3.2 | Birebir, örten, bileşke ve ters | `math-func` | ConceptVisual |
| 3.3 | Doğrusal fonksiyon, eğim ve orantı | `math-func` | — |
| 3.4 | Üstel ve logaritmik fonksiyonlar | `math-func` | ConceptVisual |
| 3.5 | Grafik yorumlama, simetri ve aktivasyon | `math-func` | — |
| 4.1 | Skaler, vektör ve boyut | `math-vector` | — |
| 4.2 | Toplama, çıkarma ve skaler çarpım | `math-vector` | — |
| 4.3 | Doğrusal birleşim ve bağımlılık | `math-vector` | — |
| 4.4 | İç çarpım, norm, uzaklık ve açı | `math-vector` | ConceptVisual |
| 4.5 | Germe, baz, boyut ve embedding | `math-vector` | — |
| 5.1 | Matris, boyut ve özel matrisler | `matrix` | — |
| 5.2 | Matris işlemleri | `matrix` | ConceptVisual |
| 5.3 | Determinant ve tekillik | `determinant` | — |
| 5.4 | Ters matris ve dönüşümler | `determinant` | — |
| 5.5 | Lineer denklem sistemleri ve Gauss | `matrix` | — |
| 6.1 | Verinin düzenlenmesi ve frekans | `probability` | — |
| 6.2 | Merkezi eğilim: ortalama, medyan, mod | `probability` | — |
| 6.3 | Yayılım: açıklık, varyans ve standart sapma | `probability` | — |
| 6.4 | Olasılık, olay ve birleşim | `probability` | — |
| 6.5 | Koşullu olasılık, bağımsızlık ve Bayes | `probability` | ConceptVisual |
| 7.1 | Limit ve yaklaşma | `derivative` | — |
| 7.2 | Süreklilik ve süreksizlik | `derivative` | — |
| 7.3 | Türev ve değişim hızı | `derivative` | — |
| 7.4 | Türev kuralları ve ekstremum | `derivative` | — |
| 7.5 | Kayıp, gradyan ve öğrenme oranı | `derivative` | ConceptVisual |
| 8.1 | Belirsiz integral ve ters türev | `integral` | — |
| 8.2 | Temel integral kuralları | `integral` | — |
| 8.3 | Belirli integral ve temel teorem | `integral` | ConceptVisual |
| 8.4 | Alan hesabı ve işaret | `integral` | — |
| 8.5 | Birikim, ortalama değer ve sayısal integral | `integral` | — |
## Yapay Zekâya Giriş (`ai`)

| Modül | Konu Başlığı | `GuideVisual` Türü | Ek Simülasyon |
|---|---|---|---|
| 1.1 | Yapay zekâ, programlama ve model | `ai-pipeline` | — |
| 1.2 | Zekâ, bilinç ve hesaplama | `ai-pipeline` | — |
| 1.3 | Dar, genel ve süper yapay zekâ | `ai-pipeline` | — |
| 1.4 | Güçlü ve zayıf yapay zekâ | `ai-pipeline` | — |
| 1.5 | Disiplinler arası yapı ve sistem bileşenleri | `ai-pipeline` | — |
| 2.1 | Otomata ve düşüncenin kökleri | `ai-pipeline` | — |
| 2.2 | Yapay zekânın doğuşu | `ai-pipeline` | — |
| 2.3 | Birinci ve ikinci yapay zekâ kışı | `ai-pipeline` | — |
| 2.4 | Makine öğrenmesi ve yükselişler | `ai-pipeline` | — |
| 2.5 | Zihin felsefesi: Turing, Çin Odası ve hesaplamacılık | `ai-pipeline` | — |
| 3.1 | Veri ve disiplinler arası anlam | `dikw` | — |
| 3.2 | DIKW: veriden bilgeliğe | `dikw` | ConceptVisual |
| 3.3 | Yapısal veri türleri | `dikw` | — |
| 3.4 | Nitel, nicel ve veri kaynağı | `dikw` | — |
| 3.5 | Veri kaynakları, kalite ve etik | `dikw` | — |
| 4.1 | Verinin değeri ve veri egemenliği | `ai-pipeline` | — |
| 4.2 | Veri toplama, etiketleme ve ön işleme | `ai-pipeline` | — |
| 4.3 | Ön yargı ve temsiliyet | `ai-metrics` | ConceptVisual |
| 4.4 | Mahremiyet, düzenleyici çerçeve ve koruma | `ai-pipeline` | — |
| 4.5 | Açık veri, açık kaynak ve demokratikleşme | `ai-pipeline` | — |
| 5.1 | Makine öğrenmesi: türler ve değerlendirme | `ai-learning` | ConceptVisual |
| 5.2 | Derin öğrenme ve sinir ağları | `ai-nn` | — |
| 5.3 | Bilgisayarla görü | `ai-fit` | — |
| 5.4 | Doğal dil işleme, GPT/BERT ve eğitim | `ai-fit` | — |
| 5.5 | Üretken yapay zekâ ve Agentic AI | `ai-pipeline` | ConceptVisual |
| 6.1 | İnsan-makine etkileşiminin dönüşümü | `ai-pipeline` | — |
| 6.2 | Hibrit zekâ | `ai-pipeline` | — |
| 6.3 | Güven, otonomi ve denetim | `ai-pipeline` | — |
| 6.4 | Şeffaflık ve açıklanabilirlik | `ai-metrics` | — |
| 6.5 | Otomasyon yanılgısı ve güvenilir AI | `ai-metrics` | — |
| 7.1 | Sağlıkta yapay zekâ | `ai-metrics` | — |
| 7.2 | Eğitimde yapay zekâ | `ai-learning` | — |
| 7.3 | Hukukta yapay zekâ | `ai-learning` | — |
| 7.4 | Sanat, tasarım ve üretken sistemler | `ai-learning` | — |
| 7.5 | Mühendislik, tarım ve çevre | `ai-learning` | — |
| 8.1 | Yapay zekâ dönüşümü ve toplum | `ai-pipeline` | — |
| 8.2 | Yapay zekâ okuryazarlığı ve yaşam boyu öğrenme | `ai-pipeline` | — |
| 8.3 | Meslekler ve kariyer yolları | `ai-pipeline` | — |
| 8.4 | Yapay zekânın gelişme eksenleri | `ai-pipeline` | — |
| 8.5 | Her disiplin için yol haritası | `ai-pipeline` | — |
