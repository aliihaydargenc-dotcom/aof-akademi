import type { Exercise } from '../assessment';
import type { Question } from '../types';

const entries: Record<string, string> = {
  python: `
1.1|order|Müze biletinde kullanıcıdan yaş alıp tutarı yazan sürecin adımlarını sırala.|Yaşı oku~Tutarı hesapla~Tutarı yaz|Veri önce okunur, sonra hesaplama sonucu üretilir.
1.2|debug|Python kurulu olduğu hâlde terminal python komutunu bulamıyor. Önce hangi ortam değişkenini incelemelisin?|PATH|Terminal komut adlarını PATH içindeki dizinlerde arar.
1.3|output|print("A", "B", sep=":") ekrana hangi tek satırı yazar?|A:B|sep argümanı yalnız öğelerin arasına yerleştirilir.
1.4|short|Standart kütüphanede proje bağımlılıklarını yalıtmak için kullanılan modülün adı nedir?|venv|venv proje için ayrı Python ortamı oluşturur.
1.5|match|Python topluluk terimlerini rollerine göre eşleştir.|PEP~CPython=Öneri belgesi~Yorumlayıcı uygulaması|PEP bir süreç, özellik veya standart önerisidir. CPython bir uygulamadır.
2.1|output|x=4; y=x; x=9; print(y) hangi değeri yazdırır?|4|x adının yeni bir nesneye bağlanması y bağını değiştirmez.
2.2|number|Python'da 23 % 7 işleminin sonucu nedir?|2|23, 7 × 3 + 2 biçiminde yazılır.
2.3|output|"kalem"[1:4] ifadesinin sonucu nedir?|ale|Dilim 1. indisi içerir ve 4. indisi dışarıda bırakır.
2.4|output|print(0 or 11) hangi değeri yazar?|11|İlk operand yanlış değer sayıldığı için or ikinci operandı döndürür.
2.5|debug|input() ile 8 yazıldı. Sayısal toplama için bu metni hangi yerleşik işlevle tam sayıya dönüştürürsün?|int~int()|input bir str döndürür. int metinsel tam sayıyı ayrıştırır.
3.1|order|İki dallı bir if/else kararının çalışma adımlarını sırala.|Koşulu değerlendir~Uygun tek dalı çalıştır~Karardan sonra devam et|Her çalıştırmada yalnız seçilen dal yürür.
3.2|number|range(2, 11, 3) döngüsünün gövdesi kaç kez çalışır?|3|2, 5 ve 8 üretilir. Üst sınır 11 dahil değildir.
3.3|short|Döngüde yalnız geçerli turu atlayıp bir sonraki tura geçiren anahtar sözcük nedir?|continue|continue kalan gövdeyi atlar. break döngüyü sonlandırır.
3.4|debug|11 / 0 ifadesi hangi Python istisnasını üretir?|ZeroDivisionError|Sıfır bölen, sıfıra bölme istisnasına yol açar.
3.5|output|x=3; print("çift" if x % 2 == 0 else "tek") ne yazdırır?|tek|Kalan 1 olduğundan else ifadesi seçilir.
4.1|short|Hesaplanan bir değeri çağırana geri vermek için hangi Python anahtar sözcüğü kullanılır?|return|return çağrıyı sonlandırır ve değeri çağırana iletir.
4.2|output|def artir(n, ek=2): return n+ek tanımından sonra ayrı bir satırda print(artir(5)) ne yazdırır?|7|İkinci argüman verilmediğinde ek varsayılanı kullanılır.
4.3|match|Ad çözümleme kapsamlarını konumlarıyla eşleştir.|Local~Global=İşlev içi~Modül düzeyi|Local geçerli işlevi, Global geçerli modülü ifade eder.
4.4|short|Bir ifadeden küçük anonim işlev oluşturmak için hangi anahtar sözcük kullanılır?|lambda|lambda bir ifade gövdeli çağrılabilir nesne üretir.
4.5|output|from math import isqrt sonrasında print(isqrt(17)) ne yazdırır?|4|isqrt, karesi girdiyi aşmayan en büyük tam sayıyı verir.
5.1|number|[10, 20, 30] listesine append(40) uygulandıktan sonra uzunluğu kaçtır?|4|append bir öğe ekler.
5.2|output|len(set([3, 3, 7, 9, 9])) ne döndürür?|3|Küme tekrarları tek öğe olarak saklar.
5.3|output|[n*n for n in range(4) if n>1] sonucu nedir? Köşeli parantez kullan.|[4, 9]~[4,9]|0 ve 1 elenir, 2 ve 3 karesiyle alınır.
5.4|number|zip([1, 2, 3], ["a", "b"]) kaç çift üretir?|2|Varsayılan zip en kısa girdi bittiğinde durur.
5.5|debug|names=[] iken names[0] hangi istisnayı doğurur?|IndexError|Boş listenin geçerli indisi yoktur.
6.1|short|open çağrısında dosyaya ekleme yapmak için kip harfi nedir?|a|a kipi yazılacak veriyi dosyanın sonuna ekler.
6.2|match|Serileştirme işlevlerini çıktılarıyla eşleştir.|json.dumps~json.loads=JSON metni~Python değeri|dumps kodlar ve loads ayrıştırır.
6.3|order|İstisnasız yürüyen try/except/else/finally yapısında çalışan blokları sırala.|try~else~finally|Hata olmadığı için except atlanır. finally her durumda çalışır.
6.4|output|date(2026, 12, 31) + timedelta(days=1) sonucunu ISO biçiminde yaz.|2027-01-01|Yılın son gününden bir gün sonrası yeni yılın ilk günüdür.
6.5|number|statistics.median([1, 4, 9, 12]) kaçtır?|6.5|Çift uzunlukta orta iki değer 4 ve 9 ortalanır.
7.1|short|Bir sınıftan oluşturulan tekil nesne için örnek sözcüğünün İngilizce karşılığı nedir?|instance|Sınıf tanımı şablondur, tek nesne instance olarak adlandırılır.
7.2|short|Erişimde işlevi çağırıp görünürde alan gibi kullanılan Python dekoratörü nedir?|property~@property|property yöntem üzerinden öznitelik erişimi sağlar.
7.3|short|Nesne oluşturulduğunda alanları başlatan özel yöntemin adı nedir?|__init__|__init__ oluşturulan nesneyi başlatır.
7.4|output|a=[]; b=[]; print(a is b) ne yazdırır?|False|İki liste eşit içeriğe sahip olsa da ayrı nesnelerdir.
7.5|match|Yöntem türünü bağlandığı parametreyle eşleştir.|örnek yöntemi~sınıf yöntemi~statik yöntem=self~cls~örtük parametre yok|Statik yönteme nesne veya sınıf otomatik geçirilmez.
8.1|short|Üst sınıf uygulamasını bulmak için kullanılan yerleşik çağrının adı nedir?|super~super()|super çözümleme sırasında bir sonraki sınıf üzerinden erişim verir.
8.2|short|Nesneleri sınıf adına göre değil sağladıkları davranışa göre kullanmaya ne denir?|duck typing~ördek tipleme|Nesnenin gereken protokolü desteklemesi yeterlidir.
8.3|short|len(nesne) çağrısının veri modelindeki özel yöntemi nedir?|__len__|len çağrısı nesnenin __len__ yöntemini kullanır.
8.4|debug|Dataclass alanındaki ortak listeyi önlemek için field parametresinin adı nedir?|default_factory|Fabrika her yeni örnek için ayrı liste oluşturur.
8.5|number|Bir kenarı 7, diğer kenarı 3 olan dikdörtgeni alan yönteminde çarparsan sonuç kaçtır?|21|Dikdörtgen alanı iki kenarın çarpımıdır.
`,
  algorithms: `
1.1|order|Tarif gibi bir algoritmanın işlem sırasını kur.|Girdileri belirle~Sonlu adımlarla işle~Çıktıyı üret|Algoritma girdileri tanımlı işlemlerle çıktıya dönüştürür.
1.2|number|Bir yöntem her aday için iki ölçüm yapıyor. 9 aday için kaç ölçüm gerekir?|18|Her aday iki ayrı ölçümü tetikler.
1.3|match|Yöntemleri temel stratejileriyle eşleştir.|Açgözlü~Kaba güç~Özyineleme=Yerel seçim~Olasılıkları deneme~Kendini çağırma|Her yaklaşımın arama ve seçim modeli farklıdır.
1.4|short|Problemi alt parçalara ayırıp çözümleri birleştiren yöntem nedir?|böl ve fethet~böl-fethet~böl ve yönet|Böl ve fethet, alt örnekleri çözüp birleştirir.
1.5|short|Tekrarlanan alt problem değerlerini saklayan üstten aşağı teknik nedir?|memoization~memoizasyon~önbellekleme|Memoizasyon aynı alt problemi yeniden çözmeyi engeller.
2.1|short|Yapının nasıl kullanıldığını iç temsilinden ayıran ilke nedir?|soyutlama|Soyutlama, işlem sözleşmesini somut depolamadan ayırır.
2.2|short|Doğru ve yanlış değerlerini taşıyan veri tipi nedir?|boolean~bool~mantıksal|Boolean ikili mantıksal alanı temsil eder.
2.3|number|İlk indis 0, son indis 9 olan dizide kaç konum vardır?|10|İki uç dahil 9−0+1 konum vardır.
2.4|match|Veri yapılarını çıkarma politikasıyla eşleştir.|Yığın~Kuyruk=LIFO~FIFO|Yığın en yeni, kuyruk en eski öğeyi seçer.
2.5|short|Bir kök ve onun alt düğümleriyle tanımlanan hiyerarşik yapı nedir?|ağaç|Ağaç parent-child ilişkileriyle hiyerarşi kurar.
3.1|short|Bir algoritmanın belirli bir dilde çalışan somut karşılığına ne ad verilir?|program|Program yürütülebilecek komutlarla algoritmayı uygular.
3.2|order|Kütüphane gecikme hesabının çözüm sürecini sırala.|Kuralları belirle~Çözümü tasarla~Örneklerle sına|Önce problem kuralları öğrenilir, sonra tasarım ve doğrulama yapılır.
3.3|short|Bir algoritmayı doğal dil ve kod benzeri ifadelerle yazmaya ne denir?|sözde kod~psödo kod~pseudocode|Sözde kod dilin sözdizimine bağlı değildir.
3.4|short|Akış şemasında koşul sorusunu gösteren şekil nedir?|eşkenar dörtgen~elmas~baklava|Karar kutusu farklı dal oklarına ayrılır.
3.5|output|x ← 1, x ← x+2, yaz x, x ← 7, yaz x. Çıktıları boşlukla ayır.|3 7|İlk yazma artışı, ikinci yazma yeni atamayı görür.
4.1|output|A=doğru ve B=yanlış iken A VE DEĞİL B sonucu nedir?|doğru~true|B'nin değili doğru olur ve iki doğru VE bağlacıyla birleşir.
4.2|output|Puan 61. Puan 70 veya üstüyse A, değilse 60 veya üstüyse B, diğer durumlarda C yaz. Çıktı nedir?|B|İlk koşul yanlış, ikinci koşul doğrudur.
4.3|number|Sayaç 4’ten başlayıp 18’i aşmadan üçer artıyor. Kaç tur yürür?|5|4, 7, 10, 13, 16 ziyaret edilir. Bir sonraki değer 19’dur.
4.4|number|x=8. x<5 iken x’i artıran while gövdesi kaç kez çalışır?|0|Koşul ilk girişten önce yanlış bulunur.
4.5|number|Dış döngü 4, iç döngü her seferinde 6 kez çalışırsa iç gövde toplam kaç kez yürür?|24|Döngüler iç içe olduğundan adetler çarpılır.
5.1|graph|n=100, 200, 400 için ölçülen karşılaştırmalar 100, 200, 400. Bu üç ölçümü hangi büyüme modeli daha yakından açıklar: doğrusal mı karesel mi?|O(n)~doğrusal~doğrusal büyüme|Girdi iki katına çıkarken iş de iki katına çıkar.
5.2|number|Girdiden bağımsız olarak üç adet sayaç kullanan yöntem 100 öğe için kaç ek sayaç kullanır?|3|Ek sayaç sayısı girdiyle büyümez.
5.3|short|Asimptotik üst sınır için kullanılan gösterimin adı nedir?|big o~o~büyük o|Büyük O üstten büyüme sınırı verir.
5.4|short|Hem üst hem alt asimptotik sınırı ifade eden simge nedir?|theta~teta~Θ|Theta aynı düzeyde hem üst hem alt sınır bildirir.
5.5|graph|Girdi ikiye katlandığında iş yaklaşık dört katına çıkıyor. Modelin adı nedir?|karesel~o(n²)~o(n^2)|Girdi çarpanı 2 olduğunda karesi 4 kat olur.
6.1|output|Soldan sağa, artan sıralama yapan kabarcık sıralamasının ilk tam turu [4, 1, 3, 2] dizisini nasıl bırakır? Sayıları boşlukla yaz.|1 3 2 4|4 sırasıyla üç komşusuyla yer değiştirip sona gider.
6.2|short|Bir heap yapısında en küçük değerin kökte olduğu tür nedir?|min heap~min-heap~minimum yığın|Min heap ebeveynin çocuklarından büyük olmamasını sağlar.
6.3|order|Birleştirmeli sıralamanın üst düzey adımlarını sırala.|Listeyi böl~Alt listeleri sırala~Sıralı alt listeleri birleştir|Birleştirme girdilerinin sıralı olması gerekir.
6.4|short|Eş anahtarlı kayıtların başlangıç sırasını koruyan sıralamaya ne denir?|kararlı~stabil~stable|Kararlı sıralama eşit anahtarların kendi sırasını korur.
6.5|number|Sıralı [2, 5, 8, 10, 20] dizisinde ikili arama ilk hangi değerle karşılaştırır?|8|Ortadaki indis 2’dir ve bu konumda 8 vardır.
7.1|short|Tek bağlı listenin son düğümünün sonraki başvurusu hangi durumu gösterir?|boş~null~yok|Sonraki başvurunun boş olması zincirin sonunu belirtir.
7.2|short|Son düğümü tekrar başa bağlanan liste türü nedir?|dairesel~dairesel liste~çevrimsel liste|Son düğüm başa bağlandığında gezinme bir döngü oluşturur.
7.3|number|Bir düğümün köke uzaklığı üç kenarsa derinliği kaçtır?|3|Derinlik kökten düğüme kadar olan kenar sayısıdır.
7.4|short|Arama ağacında yüksekliği denetlenebilir tutmanın amacı hangi yapısal durumu önlemektir?|zincirleşme~dengesizlik|Yüksek zincir aramayı doğrusal maliyete itebilir.
7.5|order|Ağaçta inorder gezinmenin ziyaret sırasını ver.|Sol alt ağaç~Kök~Sağ alt ağaç|Inorder kökü iki alt ağacın arasında işler.
8.1|short|Etiket verilmeden benzer kayıtları gruplandırmak için kullanılan iş nedir?|kümeleme~clustering|Kümeleme etiket yerine kayıtların benzerliğini kullanır.
8.2|short|Karar ağacında tahminin döndüğü çocuksuz düğüme ne denir?|yaprak|Yaprak bir sonuç ya da tahmin taşır.
8.3|number|Ağırlıklar 2 ve −1, girdiler 3 ve 4, bias 1. Ağırlıklı toplam kaçtır?|3|2×3 − 1×4 + 1 = 3.
8.4|match|Genetik algoritma terimlerini rollerine göre eşleştir.|Seçilim~Çaprazlama~Mutasyon=Ebeveyn seçme~Ebeveynleri birleştirme~Küçük rastgele değişiklik|Üç işlem aday üretme döngüsünde farklı görevler görür.
8.5|short|Tek yönlü bir veri özeti oluşturan işleme ne denir?|hash~özetleme~karma|Özetleme şifreleme gibi geri çözülebilir olmak zorunda değildir.
`,
  structures: `
1.1|short|Bir veri yapısında elemanları sırayla ziyaret etmeye ne denir?|gezinme~dolaşma~traversal|Geçiş her elemanı belirli bir sırayla işler.
1.2|short|C# sınıflarındaki ortak davranış sözleşmesini hangi dil yapısıyla tanımlarsın?|interface~arayüz|Arayüz somut veri yerleşimini dayatmadan sözleşme sağlar.
1.3|number|Ardışık aramada hedef yok ve liste 16 öğeli. Kaç karşılaştırma yapılır?|16|Yöntem her öğeyi bir kez denetler.
1.4|short|C# dilinde 32 bit işaretli tam sayının yaygın anahtar sözcüğü nedir?|int|int, System.Int32 için C# takma adıdır.
1.5|match|Koleksiyonları temel erişim özelliğiyle eşleştir.|Dizi~Sözlük~Küme=İndis~Anahtar~Üyelik|Soyut arayüz, erişimin hangi kavrama dayandığını söyler.
2.1|short|Aynı öğrenci numarası iki kez eklenemesin istiyorsan hangi soyut yapıyı seçersin?|küme~set|Küme aynı üye için tek kayıt tutar.
2.2|number|2 satır ve 6 sütundan oluşan dikdörtgen dizinin kaç hücresi vardır?|12|Toplam hücre sayısı satır ile sütun çarpımıdır.
2.3|short|C# sözlüğünde bir anahtarı denetleyip varsa değeri tek çağrıda alan yöntem nedir?|TryGetValue|TryGetValue hem başarı bilgisini hem bulunan değeri verir.
2.4|short|Öğeleri sıralı tutan ve tekrar eklemeyen .NET koleksiyonunun adı nedir?|SortedSet~SortedSet<T>|SortedSet sıralı ve benzersiz üyeler tutar.
2.1|debug|Bir sözlükte var olmayan anahtarı güvenli biçimde denetlemek için ContainsKey mi indeksleyici mi kullanılır?|ContainsKey|İndeksleyici bulunmayan anahtarda istisna verebilir.
3.1|output|Boş yığına sırasıyla P, R ve S ekle. İlk pop hangi değeri verir?|S|Yığın son eklenen öğeyi ilk çıkarır.
3.2|output|Bir kuyruğa önce U, sonra V ve W ekleniyor. İlk dequeue hangi öğeyi alır?|U|FIFO sırasıyla en eski öğe alınır.
3.3|short|Yığının en üst öğesini çıkarmadan okuyan yaygın .NET yöntemi nedir?|Peek|Peek yalnız okur ve koleksiyonun boyutunu değiştirmez.
3.4|number|Başlangıçta boş olan kuyruğa üç paket ekleyip iki paket çıkarınca kaç paket kalır?|1|Başlangıç boşsa 3 − 2 = 1.
3.5|short|Yaş veya eklenme zamanından bağımsız en acil görevi seçmek için hangi kuyruk kullanılır?|öncelikli kuyruk~priority queue|Öncelikli kuyruk öncelik anahtarına göre çıkarır.
4.1|order|Bir sıralama deneyinin ölçüm sırasını kur.|Aynı girdiyi hazırla~Algoritmayı çalıştır~İşlem sayısını kaydet|Karşılaştırılabilir bir deneyde girdi hazırlanır ve işlem sonucu kaydedilir.
4.2|number|Dört öğenin en küçüğünü seçmeli sıralamanın ilk turunda bulmak için kaç karşılaştırma gerekir?|3|İlk aday kalan üç öğeyle karşılaştırılır.
4.3|short|Performans deneyinde rastgele girdiyi yeniden oluşturmak için hangi değeri sabitlersin?|tohum~seed~rastgelelik tohumu|Aynı tohum aynı üreteçte aynı diziyi verir.
4.4|output|Eklemeli sıralamada [2, 7] önekine 5 eklendiğinde yeni önek nedir? Boşlukla ayır.|2 5 7|7 bir konum kayar, 5 ikinci sıraya yerleşir.
4.5|short|Hızlı sıralamada elemanları iki tarafa ayırmak için seçilen değerin adı nedir?|pivot|Pivot karşılaştırma için bölümleme değeridir.
5.1|number|Dizide hedef üçüncü konumda ve doğrusal arama baştan başlıyor. Kaç karşılaştırma gerekir?|3|Arama hedefe kadar birinci, ikinci ve üçüncü öğeyi görür.
5.2|short|İkili aramanın doğru eleme yapabilmesi için giriş dizisinin temel özelliği nedir?|sıralı~sıralı olmalı|Karşılaştırma yalnız sıralı dizide bir yarıyı eler.
5.3|short|Özyinelemeli doğrusal aramada indis dizinin uzunluğuna ulaşınca hedef bulunmuş mudur?|hayır~bulunamadı|Arama tüm geçerli indisleri tüketmiştir.
5.4|number|İkili aramada düşük indis 2 ve yüksek indis 8. Aşağı yuvarlanan orta indis kaçtır?|5|2 + floor((8 − 2) / 2) = 5.
5.5|number|Üçlü aramada iki bölme noktası kaç aralık oluşturur?|3|İki farklı sınır çizgisi üç alt aralık ayırır.
6.1|short|Tek bağlı liste düğümünde kendi verisine ek olarak hangi düğüme başvuru tutulur?|sonraki~next|Tek bağlı düğümde ileri yönde bir başvuru bulunur.
6.2|short|Geri ve ileri gezinmeyi doğrudan sağlayan liste türü nedir?|çift bağlı liste~çift bağlı~doubly linked list|İki bağlantı her iki yönde ilerlemeyi sağlar.
6.3|order|Tek bağlı listede bilinen A düğümünden sonra X eklemek için güvenli işlem sırasını kur.|A’nın eski sonraki düğümünü oku~X’i eski sonraki düğüme bağla~A’yı X’e bağla|Eski bağlantıyı korumadan A.next değiştirilirse kuyruk kaybolabilir.
6.4|short|Gezgin bir düğümün ilerisine geçmek için hangi başvuruyu izler?|sonraki~next|İleri gezinti güncel düğümün next alanını izler.
6.5|match|Liste türünü karakteristik bağlantısıyla eşleştir.|Tek bağlı~Çift bağlı~Dairesel=Sonraki~Önceki ve sonraki~Son düğüm başa bağlı|Dairesel bağlantı listenin uçlarını birleştirir.
7.1|short|Ağacın ebeveyni olmayan başlangıç düğümü nedir?|kök~root|Kökün üstünde ebeveyn yoktur.
7.2|number|İkili ağaçta tek düğüm en fazla kaç çocuğa sahiptir?|2|Sol ve sağ olmak üzere iki çocuk konumu vardır.
7.3|short|BST'de anahtar kökten küçükse ilk hangi alt ağaç aranır?|sol~sol alt ağaç|Standart BST sıralaması küçük değerleri sola koyar.
7.4|number|Üç düğümlü doğrusal zincirin kökten en derin düğüme yüksekliği kenar cinsinden nedir?|2|Kökle son düğüm arasında iki kenar vardır.
7.6|order|BST düğümünde postorder gezinme sırasını ver.|Sol alt ağaç~Sağ alt ağaç~Kök|Postorder kökü iki alt ağaçtan sonra ziyaret eder.
8.1|number|Yönsüz bir grafın A, B, C düğümleri ve AB, BC kenarları var. B’nin derecesi kaçtır?|2|AB ve BC kenarları B’ye değer.
8.2|match|Graf algoritmasını tipik bekleme yapısıyla eşleştir.|BFS~DFS=Kuyruk~Yığın|BFS katmanları FIFO, DFS derin dalları LIFO sırasıyla işler.
8.3|number|Bağlı, çevrimsiz, sekiz düğümlü bir ağaçta kaç kenar vardır?|7|Ağaçtaki kenar sayısı düğüm sayısının bir eksiğidir.
8.4|number|6 düğümlü grafın bitişiklik matrisi kaç hücre içerir?|36|Kare matris 6 satır ve 6 sütun içerir.
8.5|short|BFS, düğümün tekrar kuyruğa eklenmesini önlemek için hangi koleksiyonu tutar?|ziyaret kümesi~ziyaret edilenler~visited~görülenler|Görülen düğümler kümeyle takip edilir.
`,
  math: `
1.1|short|Bir modelin daha önce görmediği gözlemlerde de tutarlı sonuç üretme becerisine ne denir?|genelleme|Genelleme eğitim dışı örnekler üzerindeki davranışı açıklar.
1.2|number|4 satır ve 3 sütundan oluşan veri matrisinde kaç değer vardır?|12|Matris 4×3 hücre içerir.
1.3|short|3/7, kesir biçiminde yazılabilen hangi sayı kümesindedir?|rasyonel~rasyonel sayılar~q|Pay ve payda tam sayı olup payda sıfır değildir.
1.4|number|2 × (7 − 4) + 5 işleminin sonucu nedir?|11|Parantez, çarpma ve toplama bu sırayla yapılır.
1.5|number|√81 − 2³ işleminin sonucu nedir?|1|Karekök 9, kuvvet 8 ve fark 1’dir.
2.1|output|p doğru, q yanlış. p ∧ q önermesinin doğruluk değeri nedir?|yanlış~false|VE bağlacı yalnız iki giriş de doğruysa doğrudur.
2.2|output|p doğru ve q yanlışsa p ⇒ q önermesinin doğruluk değeri nedir?|yanlış~false|Koşullu önerme yalnız öncül doğru ve sonuç yanlışken yanlıştır.
2.3|short|p ∨ ¬p gibi her durumda doğru önermeye ne ad verilir?|totoloji|Bir önerme veya değili her değerlemede doğrudur.
2.4|number|A={1, 3, 5}, B={2, 3, 5, 7}. A∩B kaç öğe içerir?|2|Ortak öğeler 3 ve 5’tir.
2.5|number|A üç, B dört elemanlıysa A×B kaç sıralı çift içerir?|12|Her A elemanı her B elemanıyla eşlenir.
3.1|short|f(x)=1/(x−4) fonksiyonunun gerçek sayılardaki tanım kümesinde dışarıda bırakılan sayı hangisidir?|4|x=4 payda değerini sıfır yapar.
3.2|number|f(x)=x+2 ve g(x)=3x. f(g(4)) kaçtır?|14|Önce g(4)=12, sonra f(12)=14 bulunur.
3.3|graph|Bir doğru (0, 2) ve (3, 8) noktalarından geçiyor. Grafiği tanımlayan doğrusal kuralı y=ax+b biçiminde yaz.|y=2x+2~y = 2x + 2~2x+2|Eğim 6/3=2 ve y ekseni kesişimi 2’dir.
3.4|number|log₂(32) değeri nedir?|5|2’nin beşinci kuvveti 32’dir.
3.5|graph|Bir grafik x=−2 ve x=2 için aynı y değerini veriyor ve y eksenine göre bütünüyle simetrik. Böyle fonksiyonun adı nedir?|çift~çift fonksiyon|Çift fonksiyonda f(−x)=f(x) olur.
4.1|number|(2, −1, 5) vektörünün boyutu kaçtır?|3|Üç bileşen vardır.
4.2|output|(1, 4) + (3, −2) vektörünün bileşenlerini boşlukla ayır.|4 2|Karşılık gelen bileşenler ayrı ayrı toplanır.
4.3|short|(2, 4) ve (1, 2) vektörleri doğrusal bağımlı mı bağımsız mı?|bağımlı~doğrusal bağımlı|Birinci vektör ikincinin iki katıdır.
4.4|number|(3, 4) vektörünün Öklid normu kaçtır?|5|√(9+16)=5.
4.5|number|ℝ³ uzayının herhangi bir bazında kaç vektör bulunur?|3|Baz vektörü sayısı uzayın boyutuna eşittir.
5.1|match|Matrisleri tanımlarıyla eşleştir.|Birim~Sıfır~Köşegen=Ana köşegen 1 ve diğerleri 0~Tüm elemanlar 0~Köşegen dışı elemanlar 0|Birim matris köşegen bir matrisin özel hâlidir.
5.2|number|[2, 3] satırı ile [4, 1] sütununun çarpımı kaçtır?|11|2×4 + 3×1 = 11.
5.3|number|Köşegeninde 2 ve −3 olan 2×2 köşegen matrisin determinantı kaçtır?|-6|Köşegen matrisin determinantı köşegen çarpımıdır.
5.4|short|Determinantı 0 olan kare matrisin tersi var mı?|hayır~yok~yoktur|Determinant 0 ise matris tekildir.
5.5|number|x+y=9 ve y=4 sisteminde x kaçtır?|5|İkinci denklem ilkinde yerine konur.
6.1|number|Bir tabloda A 3, B 7, C 2 kez görülüyor. Toplam mutlak frekans nedir?|12|Mutlak frekanslar toplanır.
6.2|number|2, 2, 5, 9, 12 veri kümesinin medyanı nedir?|5|Sıralı beş değerin üçüncü elemanı medyandır.
6.3|number|En küçük gözlem −3, en büyük gözlem 8. Açıklık kaçtır?|11|Açıklık maksimumdan minimum çıkarılarak bulunur.
6.4|number|Adil altı yüzlü zarda çift değer gelme olasılığını ondalık yaz.|0.5|Çift üç sonuç vardır. 3/6=0,5.
6.5|number|İki bağımsız olayın olasılıkları 0,2 ve 0,5. İkisinin de gerçekleşme olasılığı nedir?|0.1|Bağımsız olayların kesişim olasılığı çarpımdır.
7.1|number|x → 2 iken 3x+1 ifadesinin limiti kaçtır?|7|Doğrusal ifade süreklidir ve x=2 yerine konur.
7.2|graph|x=0 noktasında soldan limit 1, sağdan limit 4. İki yönlü limit var mı?|hayır~yok~yoktur|İki yönlü limit için sağ ve sol limit eşit olmalıdır.
7.3|number|Bir konum fonksiyonu s(t)=t². t=3 anındaki türev değeri kaçtır?|6|Türev s′(t)=2t olur.
7.4|number|f(x)=x²−6x+5 parabolünün tepe noktasındaki x değeri nedir?|3|Türev 2x−6 sıfıra eşitlenir.
7.5|number|w=8, gradyan 2 ve öğrenme oranı 0,1. Bir iniş adımından sonra w kaçtır?|7.8|w yeni = 8 − 0,1×2.
8.1|short|Bir fonksiyonun tüm antitürevlerini yazarken eklenen sabit genellikle hangi harfle gösterilir?|c~+c|Türevi sıfır olan sabit, antitürev ailesini tamamlar.
8.2|number|x fonksiyonunun x²/2 + C antitürevinde x=4, C=0 için değer kaçtır?|8|16/2=8.
8.3|number|f(x)=3 sabit fonksiyonunun 1 ile 5 arasındaki belirli integrali kaçtır?|12|Sabit yükseklik 3, aralık uzunluğu 4’tür.
8.4|graph|Bir eğri [0,2] boyunca x ekseninin altında ve y=−1 sabitinde. İşaretli integralin işareti nedir?|negatif~eksi|Eksen altındaki dikdörtgen −2 katkı yapar.
8.5|number|f(x)=6 sabit fonksiyonunun [1, 7] aralığındaki ortalama değeri nedir?|6|Sabit fonksiyonun aralık ortalaması sabit değerin kendisidir.
`,
  ai: `
1.1|match|Model geliştirme terimlerini tanımlarıyla eşleştir.|Veri~Model~Tahmin=Gözlemler~Öğrenilen kural~Yeni çıktı|Model, veriden öğrenilen ilişkilerle tahmin üretir.
1.2|short|Karmaşık bir davranışın yürütülebilir işlemlerle temsil edilmesine ne denir?|hesaplama~hesaplamalı modelleme|Hesaplama davranışı işlemlerle ifade eder.
1.3|short|Yalnız e-posta sınıflandıran bir model genel mi dar yapay zekâ mı sayılır?|dar~dar yapay zekâ|Tek göreve odaklı sistem dar kapsamlıdır.
1.4|short|Bir sistemin gerçek anlayışı yerine davranışsal taklit ürettiğini savunan bakış güçlü mü zayıf AI mı?|zayıf~zayıf ai~zayıf yapay zekâ|Zayıf AI, davranışı simüle etmenin anlayış gerektirmediğini kabul eder.
1.5|order|Bir modelin kullanım sürecindeki üç adımı sırala.|Girdi al~Modeli uygula~Çıktıyı değerlendir|Girdi olmadan tahmin oluşmaz, çıktı denetimi sonradır.
2.1|short|Girdi ve mevcut duruma göre yeni duruma geçen soyut makinenin adı nedir?|otomat~otomata|Otomat, geçiş kurallarıyla durum değiştirir.
2.2|short|Yapay zekânın alan olarak adlandırılmasıyla ilişkilendirilen 1956 çalıştayı nerede düzenlendi?|dartmouth~dartmouth college~dartmouth koleji|Dartmouth College’daki çalıştay alan tarihinin bilinen dönüm noktalarındandır.
2.3|short|Beklenti ve fonlamanın gerilediği yapay zekâ dönemlerine ne denir?|yapay zekâ kışı~ai kışı~yapay zeka kışı|Terim yatırım ve ilginin azaldığı dönemleri belirtir.
2.4|short|Kuralları tek tek yazmak yerine gözlemlerden model kurmaya ne denir?|makine öğrenmesi|Model parametreleri veriye dayanarak belirlenir.
2.5|short|Dilsel davranışı konuşmayla sınayan tarihî düzenek hangi isimle bilinir?|turing testi|Turing'in taklit oyunu davranışsal bir ölçüttür.
3.1|short|Bir sıcaklık kaydındaki ölçüm birimi ve tarih, değerin anlamı için hangi tür bilgiyi sağlar?|bağlam~üst veri~metadata|Bağlam tek sayıya yorumlanabilir anlam kazandırır.
3.2|order|DIKW zincirini temelden uygulamaya doğru sırala.|Veri~Enformasyon~Bilgi~Bilgelik|İşlenen veri enformasyon, yorum bilgi, bağlama uygun uygulama bilgelik olur.
3.3|short|Düzenli sütunları ve veri türleri olan satış tablosu yapılandırılmış mı yapılandırılmamış mı?|yapılandırılmış~yapılandırılmış veri|Tablo tanımlı şemaya sahiptir.
3.4|match|Gözlemleri veri türleriyle eşleştir.|Ölçülen ağırlık~Meyve türü=Nicel~Nitel|Ağırlık bir miktardır, tür ise kategoridir.
3.5|short|Eksik ve hatalı kayıtları belirlemek doğrudan hangi veri özelliğinin denetimidir?|kalite~veri kalitesi|Eksik ve tutarsız kayıtlar kalite sorunlarıdır.
4.1|short|Veri üzerinde kimin kontrol, saklama ve kullanım yetkisi olduğunu gündeme getiren kavram nedir?|veri egemenliği|Veri egemenliği yetkiyi, kontrolü ve geçerli kuralları ele alır.
4.2|order|Etiketli model değerlendirme hattını sırala.|Örnekleri topla~Doğru sınıfları etiketle~Eğitim ve test için ayır|Bağımsız test kümesi model eğitimine karışmamalıdır.
4.3|short|Yalnız bir mahalleden veri alıp tüm şehir için karar vermek hangi temel sorunu doğurur?|temsiliyet~örnekleme yanlılığı~temsil yanlılığı|Tek bölge şehirdeki farklı grupları temsil etmeyebilir.
4.4|short|Bir çalışma için gereken en az kişisel bilgiyi toplama ilkesinin adı nedir?|veri minimizasyonu~veri azaltma|Amaç için gerekli olandan fazlasını toplamamak mahremiyet sağlar.
4.5|short|Bir veri dosyasını indirilebilir kılan bağlantı tek başına yeniden kullanma izni verir mi?|hayır|Yeniden kullanma izni lisans ve erişim koşullarına bağlıdır.
5.1|number|10 test örneğinin 8’i doğru sınıflandı. Doğruluk yüzde kaçtır?|80|8/10×100=80.
5.2|short|Bir sinir ağında giriş ve çıkış arasında kalan katmanın adı nedir?|gizli katman|Gizli katman girdilerin ara gösterimlerini işler.
5.3|match|Görü görevlerini çıktı biçimleriyle eşleştir.|Sınıflandırma~Nesne tespiti~Bölütleme=Görsel etiketi~Konum ve etiket~Piksel sınıfları|Görevlerin farkı beklenen çıktıdır.
5.4|short|Bir belgeyi modelin işleyebileceği metin parçalarına ayırma işlemine ne denir?|tokenizasyon~belirteçlere ayırma~tokenization|Tokenizasyon belgeleri belirteç dizilerine dönüştürür.
5.5|short|Bir metin modelinin ikna edici ama temelsiz bilgi üretmesi için yaygın terim nedir?|halüsinasyon~uydurma|Üretilen bilgi ikna edici görünse de bağımsız kanıt gerektirir.
6.1|short|Bir sistem uzmanı yalnız öneriyle destekliyor, son karar uzmanda kalıyor. Bu otomasyon mu karar desteği mi?|karar desteği|Sistem önerir, insan karar yetkisini korur.
6.2|short|İnsan sezgisi ile hesaplamalı aracın bir işte birlikte kullanılmasına ne denir?|hibrit zekâ~hibrit zeka|İki taraf tamamlayıcı beceriler sunar.
6.3|order|Riskli bir otomatik öneriye karşı insanın kontrol sırasını kur.|Girdiyi ve öneriyi incele~Gerekçeyi bağımsız doğrula~Kararı kaydet|Anlamlı denetim karar verilmeden önce yapılır.
6.4|short|Tek bir önerinin hangi girdiler nedeniyle verildiğini açıklama özelliğinin adı nedir?|açıklanabilirlik|Öneriye etki eden gerekçeler erişilebilir olmalıdır.
6.5|short|Otomatik sonucu sırf sistem verdiği için sorgulamadan kabul etmeye ne denir?|otomasyon yanlılığı~otomasyon yanılgısı|Aşırı güven bağımsız değerlendirmeyi bastırabilir.
7.1|short|Bir hastalığı kaçırmanın maliyeti yüksekse doğru pozitiflerin yakalanma oranını hangi ölçü verir?|duyarlılık~recall~hassasiyet|Duyarlılık gerçek pozitifler içinden yakalananların payıdır.
7.2|short|Raporlanan eğitim başarısının gerçekten öğrenmeyi ölçüp ölçmediği hangi ölçüm özelliğidir?|geçerlik~geçerlilik|Geçerlik, ölçümün hedef yapıyı ne ölçüde ölçtüğünü sorar.
7.3|short|Otomatik sistemin kararından etkilenen kişinin karara karşı başvurabilmesi hangi hakla ilgilidir?|itiraz~itiraz hakkı|İtiraz, insan tarafından yeniden inceleme olanağı sağlar.
7.4|short|Bir görsel üretiminde kaynak yaratıcıların izin koşullarını denetlemek hangi konudur?|telif~telif hakkı~lisans|Eserlerin kullanım koşulları lisans ve telif kapsamındadır.
7.5|graph|Enerji tüketim grafiği öğlen yükseliyor ve gece düşüyor. Yatay eksen zaman ise gözlem günlük mü sabit mi değişim gösterir?|günlük~günlük değişim|Günün saatine göre farklı değerler gözlenir.
8.1|short|Yapay zekânın işi tamamen ortadan kaldırmadan görev dağılımını değiştirmesi hangi dönüşümdür?|iş dönüşümü~görev dönüşümü|Meslek aynı kalabilir, uygulanan görevler değişebilir.
8.2|order|Bir modelin çıktısını değerlendirirken yapılacak üç adımı sırala.|İddiayı tanımla~Güvenilir kaynakla karşılaştır~Belirsizliği kaydet|Önce neyin denetlendiği belirlenir, sonra doğrulama yapılır.
8.3|short|Bir modelin girdilerini, sürümünü ve sınırlarını sonradan inceleyebilmek hangi yaklaşımdır?|izlenebilirlik~belgeleme|Kayıt ve belgeler çıktının nasıl üretildiğini izlenebilir kılar.
8.4|number|Aynı modelin test maliyeti 15 birimden 9’a düşüyor. Mutlak azalma kaç birimdir?|6|İlk ve son maliyet arasındaki fark 15−9’dur.
8.5|match|Proje rollerini ana sorumluluklarıyla eşleştir.|Alan uzmanı~Veri sorumlusu~Değerlendirici=Kullanım bağlamı~Veri kalitesi~Bağımsız ölçüm|Farklı roller modelin farklı risklerini denetler.
`,
};

function task(type: string, raw: string): Exercise {
  switch (type) {
    case 'number': return { type, expected: Number(raw), tolerance: 0.000001 };
    case 'order': {
      const expected = raw.split('~');
      return { type, items: [...expected.slice(1), expected[0]], expected };
    }
    case 'match': {
      const [left, right] = raw.split('=');
      return { type, items: left.split('~'), expected: right.split('~') };
    }
    case 'short':
    case 'output':
    case 'debug':
    case 'graph': return { type, accepted: raw.split('~') };
    default: throw new Error('Bilinmeyen soru türü: ' + type);
  }
}

export function additionalQuestions(course: string): Question[] {
  return (entries[course] ?? '').trim().split('\n').filter(Boolean).map((line, index) => {
    const [module, type, q, raw, explanation] = line.split('|');
    return { id: 'ek-' + String(index + 1).padStart(2, '0'), module, kind: 'Özgün uygulama',
      q, explanation, opts: [], correct: -1, exercise: task(type, raw) };
  });
}
