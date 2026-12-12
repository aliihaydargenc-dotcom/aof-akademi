import type { Question } from '../types';

// Each row has a stable ID, module, stem, five options, key and solution.
const material: Record<string, string> = {
math: `
01|1.2|Her biri dört ölçüm içeren 48 günlük sera kaydında bir gün bir satırsa veri matrisi kaç satır ve sütundan oluşur?|4 × 48|48 × 1|48 × 4|4 × 4|1 × 192|C|Günler satır, ölçülen dört özellik sütun oluşturur.
02|1.4|8 − 3 × (−2) + (−12) ÷ 3 işleminin sonucu nedir?|−2|2|6|10|18|D|Çarpım −6, bölüm −4. Sonuç 8 − (−6) − 4 = 10.
03|2.2|p yanlış, q doğru iken hangi ifade yanlıştır?|¬p|q ∨ p|p ⇒ q|¬p ∧ q|q ⇒ p|E|q ⇒ p doğru öncülden yanlış sonuca gider.
04|2.4|18 kişi çizim, 13 kişi fotoğraf kursuna kayıtlı. 5 kişi ikisine de kayıtlıysa en az bir kursa kayıtlı kaç farklı kişi vardır?|26|31|36|23|21|A|Ortak kişiler bir kez sayılır. 18 + 13 − 5 = 26.
05|3.3|Doğrusal bir ücret grafiğinde 2 saat 90 TL, 5 saat 180 TL tutuyor. Eğim kaç TL/saattir?|15|30|45|60|90|B|Ücret farkını süre farkına böl: 90/3 = 30.
06|3.5|Hangisinin grafiği y eksenine göre simetriktir?|x³+1|x²+x|x−2|x³−x|x⁴+2x²−1|E|Çift kuvvetler ve sabit terim x yerine −x yazınca değişmez.
07|4.4|u=(3, −2) ve v=(2, k) dik ise k kaçtır?|−3|−2|2|3|6|D|İç çarpım 6 − 2k = 0 olmalı. k=3.
08|4.3|(2, 6) ve (−1, −3) için hangi ifade doğrudur?|Diktirler|Doğrusal bağımsızdırlar|Biri diğerinin skaler katıdır|İkisi de birim vektördür|Farkları sıfırdır|C|Birinci vektör ikincinin −2 katıdır. Bu yüzden bağımlıdırlar.
09|5.2|A=[[1,2],[3,0]], B=[[2,1],[4,5]]. AB’nin ilk satır ikinci sütun elemanı nedir?|3|7|9|10|11|E|A’nın ilk satırıyla B’nin ikinci sütununun iç çarpımı 1·1 + 2·5 = 11.
10|5.3|A=[[6,2],[9,3]] için hangi ifade doğrudur?|A terslenebilir|det(A)=36|A birim matristir|det(A)=0|A simetriktir|D|det(A)=6·3−2·9=0. Matris tekildir.
11|6.2|Bir rapor 6 ve 10 puana sırasıyla %25 ve %75 ağırlık veriyor. Ağırlıklı ortalama kaçtır?|9|7|8|10|16|A|0,25·6 + 0,75·10 = 9.
12|6.4|P(A)=0,50, P(B)=0,35, P(A∩B)=0,15. En az bir olayın gerçekleşme olasılığı nedir?|0,15|0,55|0,70|0,85|1|C|P(A∪B)=0,50 + 0,35 − 0,15 = 0,70.
13|7.1|x, 4’e yaklaşırken (x²−16)/(x−4) ifadesinin limiti nedir?|0|4|6|8|Yoktur|D|x≠4 için (x−4) sadeleşir. Kalan x+4 ifadesinin limiti 8’dir.
14|7.5|L(w)=(w−1)², w=5 ve öğrenme oranı 0,25. Bir iniş adımından sonra w kaçtır?|2|3|4|5|7|B|L′(5)=8. Yeni değer 5−0,25·8 = 3.
15|8.3|∫₀² (3x²+1) dx değeri nedir?|6|8|9|10|14|D|Bir ters türev x³+x’tir. F(2)−F(0)=10.
16|8.4|f(x)=x−2 ile x ekseni arasında [0, 4] aralığındaki toplam geometrik alan kaçtır?|−4|0|2|8|4|E|Tabanı ve yüksekliği 2 olan iki üçgen vardır. Alanların toplamı 4’tür.
17|5.1|Bir öneri motorunda 150 kullanıcı ve her kullanıcıya ait 8 davranış özelliği vardır. Bu veri matrisinin transpozu Aᵀ hangi boyuttadır?|150 × 8|8 × 150|158 × 1|8 × 8|150 × 150|B|Veri matrisi 150 × 8 boyutundadır; transpoz alındığında satır ve sütun yer değiştirir ve boyut 8 × 150 olur.
18|5.4|A=[[4, 2], [1, 3]] matrisinin determinantı det(A) ve terslenebilirlik durumu nedir?|det(A)=14, tersi yoktur|det(A)=10, terslenebilir|det(A)=0, tekildir|det(A)=8, birim matristir|det(A)=−10, tersi yoktur|B|det(A)=4·3 − 2·1 = 10 ≠ 0 olduğundan dönüşüm alanı sıfıra çökmez ve matrisin tersi vardır.
19|6.3|Bir sınıftaki puanların Q1=52 ve Q3=78 değerleri biliniyor. Çeyrekler açıklığı (IQR) kaçtır?|26|65|130|13|52|A|Çeyrekler açıklığı IQR = Q3 − Q1 = 78 − 52 = 26’dır.
20|6.5|Bir yapay zekâ modelinin ürettiği X rastgele değişkeni 0, 2 ve 4 değerlerini sırasıyla 0,25, 0,50 ve 0,25 olasılıkla alıyor. Beklenen değer E(X) kaçtır?|1|1,5|2|2,5|3|C|E(X) = 0·0,25 + 2·0,50 + 4·0,25 = 0 + 1 + 1 = 2’dir.
21|7.2|f(x)=(x²−9)/(x−3) fonksiyonu x=3 noktasında tanımsızdır ancak limiti 6’dır. Bu süreksizlik türü nedir?|Sıçrama süreksizliği|Sonsuz süreksizlik|Kaldırılabilir süreksizlik|Salınım süreksizliği|Asimptotik süreksizlik|C|Limit mevcut ve sonlu olduğu hâlde f(3) tanımsızsa boşluk tek nokta tanımıyla giderilebilir; bu kaldırılabilir süreksizliktir.
22|7.4|f(x)=x³−6x²+9x+2 fonksiyonunun x=1 noktasındaki ikinci türevi f″(1) kaçtır ve ne gösterir?|f″(1)=−6, yerel maksimum|f″(1)=6, yerel minimum|f″(1)=0, dönüm noktası|f″(1)=−3, artan|f″(1)=3, sabit|A|f′(x)=3x²−12x+9 ve f″(x)=6x−12’dir. x=1’de f′(1)=0 ve f″(1)=−6 < 0 olduğundan yerel maksimum vardır.
23|8.1|f′(x)=4x³+2 ve f(0)=5 koşulunu sağlayan f(x) fonksiyonu aşağıdakilerden hangisidir?|x⁴+2x|x⁴+2x+5|12x²+5|4x⁴+2x+5|x⁴+5|B|4x³+2’nin belirsiz integrali x⁴+2x+C’dir. f(0)=5 olduğundan C=5 bulunur.
24|8.5|Bir aracın hızı v(t)=6t m/sn olarak değişmektedir. t=1 ile t=3 saniyeleri arasındaki toplam yer değiştirme kaç metredir?|12|18|24|30|36|C|∫₁³ 6t dt = [3t²]₁³ = 27 − 3 = 24 metre yer değiştirme verir.
`,
ai: `
01|1.1|Bir depo siparişleri yalnız yöneticinin yazdığı sabit eşiklerle sınıflandırıyor. Bu hangi yaklaşımdır?|Derin öğrenme|Kural tabanlı programlama|Pekiştirmeli öğrenme|Üretken yapay zekâ|Kümeleme|B|Kararlar veriden öğrenilen parametreler yerine önceden yazılmış kurallardan çıkar.
02|1.3|Sistem yalnızca hasarlı yol işaretlerini tanıyabiliyor. Başka görevleri yerine getiremiyorsa hangi sınıftadır?|Genel yapay zekâ|Bilinçli yapay zekâ|Dar yapay zekâ|Süper zekâ|Genel amaçlı akıl yürütücü|C|Tek göreve uzmanlaşan sistem dar yapay zekâdır.
03|2.1|Bir sera denetleyicisi sıcaklığı ölçüp fanı ayarlıyor. Bir sonraki ölçüm yeni ayarı belirliyor. Hangi mekanizma var?|Sentetik veri|Sabit zamanlayıcı|Sembolik ispat|Geri besleme|Etiketleme|D|Sistemin ölçülen sonucu tekrar denetim girdisine dönüşür.
04|2.5|Bir deneyde insan değerlendirici, sadece yazılı sohbetten karşı tarafın insan olup olmadığını anlamaya çalışıyor. Hangi düşünceye dayanır?|Çin Odası|Dartmouth çalıştayı|Yapay zekâ kışı|Çoklu zekâ|Turing’in taklit oyunu|E|Turing’in yaklaşımı metin yoluyla sergilenen davranışı değerlendirir.
05|3.3|Alanları kayda göre değişebilen anahtar–değer çiftleri içeren JSON belgeleri hangi gruba girer?|Yarı yapılandırılmış|Tamamen yapılandırılmamış|Sadece nicel|İlişkisel tablo|Her durumda sentetik|A|Anahtarlar bir iç düzen sağlar, kayıtlar aynı katı tablo şemasını paylaşmak zorunda değildir.
06|3.4|“Başlangıç, orta, ileri” seviyeleri anlamlı biçimde sıralanabiliyor. Değişkenin türü nedir?|Nominal|Sürekli|Kesikli sayısal|Ordinal|Oran ölçeği|D|Kategoriler sıralanır fakat aralarındaki fark sayısal olarak ölçülmez.
07|4.2|Nadir makine arızalarını modellemek için simülasyondan kayıt üretiliyor. Bunlar hangi veri türüdür?|Birincil saha ölçümü|Anonimleştirilmiş gerçek kayıt|Açık kaynak yazılım|Meta veri|Sentetik veri|E|Kayıtlar gerçek ölçümden alınmamış, simülasyonla üretilmiştir.
08|4.3|Bir konuşma modeli yalnız sessiz odalarda kaydedilmiş seslerle eğitiliyor ve sokakta başarısız oluyor. Eğitimde hangi adım bu sorunu hedefler?|Çeşitli ses ortamlarından kayıt eklemek|Aynı kayıtları çoğaltmak|Sokak kayıtlarını testten çıkarmak|Etiketleri rastgele atamak|Dosya uzantılarını eşitlemek|A|Eksik ortamları örneklemek eğitim verisinin gerçek kullanımı temsil etmesini iyileştirir.
09|5.1|Bir depo, bozuk ürünlere ait etiketli fotoğraflarla “sağlam/bozuk” tahmini eğitiyor. Hangi iş yapılıyor?|Denetimsiz kümeleme|Denetimli sınıflandırma|Pekiştirmeli öğrenme|Denetimli regresyon|Boyut indirgeme|B|Etiketler biliniyor ve hedef iki ayrı sınıftan biri.
10|5.3|Model her koli hasarının görseldeki yerini ve türünü döndürüyor. Hangi görev en iyi karşılar?|Metin özetleme|Görsel sınıflandırma|Nesne tespiti|Kümeleme|Sözcük belirteçleme|C|Nesne tespiti bir görseldeki örneklerin hem konumunu hem etiketini verir.
11|6.1|Bir belediye sistemi arıza kayıtlarını sıralıyor, son önceliği ekip yöneticisi belirliyor. Bu kullanım nedir?|Tam otomasyon|Veri üretimi|Donanım denetimi|Karar desteği|Dosya sınıflandırma|D|Sistem öneri sunar. Nihai karar insandadır.
12|6.5|Uzman, kanıt incelemeden sırf sistem önerdiği için bir başvuruyu reddediyor. Hangi risk gerçekleşiyor?|Örnekleme yanlılığı|Veri şifreleme|Algoritma şeffaflığı|Test sızıntısı|Otomasyon yanlılığı|E|Otomatik öneriye sorgulamadan güvenmek otomasyon yanlılığıdır.
13|7.1|Bir sağlık taramasında hastaları kaçırmayı azaltmak için hangi ölçünün yükselmesi doğrudan hedeflenir?|Duyarlılık|Yanlış negatif oranı|Model boyutu|Veri sıkıştırma oranı|Yanlış negatif sayısı|A|Duyarlılık, gerçek hastaların ne kadarının yakalandığını ölçer.
14|7.3|Otomatik karar verilen başvuruda kişi, kararın yeniden değerlendirilmesini isteyebiliyor. Hangi hak uygulanıyor?|Belge biçimi seçme|Karara itiraz|Açık kaynak lisansı|Anonim veri üretimi|Model sürümü seçme|B|Kararı yeniden inceletme talebi itiraz hakkının örneğidir.
15|8.2|Bir dil modeli önemli bir iddia ve bir kaynak adı üretiyor. İddiayı paylaşmadan önce en uygun adım hangisidir?|Çıktıyı daha özgüvenli yazdırmak|Kaynak adını kaldırmak|Kaynaktaki asıl metni bulup iddiayı karşılaştırmak|Aynı yanıtı yeniden istemek|Yalnız yanıt uzunluğunu denetlemek|C|Modelin verdiği atıf hatalı olabilir. İddia bağımsız kaynaktan kontrol edilir.
16|8.1|Yapay zekâ rapor taslağı hazırlıyor, çalışanlar saha denetimi ve son incelemeyi sürdürüyor. Örnek öncelikle neyi gösterir?|Mesleğin tamamen kalkmasını|İş gücünün otomatik olarak azalmasını|Veri mahremiyeti yasağını|Meslek içinde görevlerin yeniden dağılmasını|Yapay sistemin hukuki yetkisini|D|Araç bir görevi devralıyor. Mesleğin diğer görevleri sürüyor.
17|5.2|Çok katmanlı bir yapay sinir ağında doğrusal olmayan ilişkileri öğrenebilmek için katman çıkışlarına ne uygulanır?|Yalnızca ortalama alma|Aktivasyon fonksiyonu|Dosya sıkıştırma|Sabit sıralama|Rastgele etiket silme|B|Aktivasyon fonksiyonları (ReLU, sigmoid vb.) ağa doğrusal olmayan temsil gücü kazandırır.
18|5.4|Bir müşteri destek botu, kullanıcının yazdığı şikâyet cümlesindeki duyguyu ve ana konuyu çıkarıyor. Bu hangi alanın görevidir?|Bilgisayarla görü|Doğal dil işleme (NLP)|Robotik kinematik|Donanım hızlandırma|Veri anonimleştirme|B|Doğal dil işleme insan dilindeki metinleri anlamlandırma ve sınıflandırma görevlerini kapsar.
19|6.3|Otonom bir tıbbi karar sisteminde model yüksek riskli bir vakada kararı hekime devrediyor. Bu tasarım ilkesi nedir?|Tam özerklik|İnsan denetimli döngü (Human-in-the-loop)|Sentetik veri üretimi|Model sıkıştırma|Tek taraflı otomasyon|B|Belirsizlik veya risk yükseldiğinde insan uzmanını karar döngüsüne dahil etmek güvenli denetim sağlar.
20|6.4|Bir kredi başvuru sisteminin ret gerekçesini “gelir/borç oranı” gibi anlaşılır etkenlerle sunabilmesi hangi özelliği ifade eder?|Açıklanabilirlik|Veri artırımı|Aşırı öğrenme|Ölçeklenebilirlik|Paralel işleme|A|Açıklanabilirlik, model çıktısının arkasındaki başlıca etkenlerin insanlarca anlaşılır biçimde sunulmasıdır.
21|7.1|Bir kanser tarama modelinde gerçek hastaların yanlışlıkla “sağlıklı” etiketlenmesi (yanlış negatif) çok tehlikelidir. Hangi metrik öncelikle yükseltilmelidir?|Duyarlılık (Recall)|Eğitim süresi|Sıkıştırma oranı|Dosya boyutu|Parametre sayısı|A|Duyarlılık gerçek pozitifleri yakalama oranıdır; yanlış negatifleri azaltmak için yükseltilir.
22|7.3|Bir şirketin yapay zekâ ile aldığı işe alım kararında adayın verilerinin hangi amaçla işlendiğini ve mantığını öğrenebilmesi hangi ilkeyle ilgilidir?|Şeffaflık ve bilgilendirme|Donanım sanallaştırma|Sentetik çoğaltma|Rastgele örnekleme|Açık ağırlık dağıtımı|A|Şeffaflık, karar süreçlerinden etkilenen kişilerin veri kullanımını ve temel mantığı bilmesini gerektirir.
23|8.2|Üretken yapay zekânın gerçekte var olmayan bir mahkeme kararını varmış gibi üretmesi hangi olguya örnektir?|Aşırı uyum|Halüsinasyon|Boyut indirgeme|Gradyan patlaması|Öznitelik ölçekleme|B|Üretken modellerin doğrulanmamış veya uydurma bilgiyi özgüvenle üretmesi halüsinasyon olarak adlandırılır.
24|8.4|Bir kurum hem güçlü açık kaynak modelleri takip ediyor hem de çalışanlarına veri okuryazarlığı eğitimi veriyor. Bu durum neyi gösterir?|Yalnız donanım yatırımını|Teknik ve insani becerilerin birlikte geliştirilmesini|Tüm çalışanların işten çıkarılmasını|Veri gizliliğinin kaldırılmasını|Kural tabanlı sisteme dönüşü|B|Yapay zekâ dönüşümü hem teknik altyapıyı hem de insan kaynağının eleştirel okuryazarlığını birlikte gerektirir.
`,
python: `
01|1.5|PEP 8’e göre hangi sınıf adı önerilen biçimdedir?|hava_istasyonu|HavaIstasyonu|HAVA_ISTASYONU|havaisTasyonu|hava-istasyonu|B|Sınıf adlarında CapWords biçimi önerilir.
02|1.3|print("P", "Q", sep=":", end="!") hangi metni üretir?|P:Q|P!Q:|P:Q!|P:Q:!|PQ!|C|sep değerlerin arasına, end sonuna eklenir.
03|2.6|x = 4; y = x; x = "4" işlemlerinden sonra y’nin türü ve değeri nedir?|str, "4"|float, 4.0|str, "x"|int, 4|NoneType, None|D|x yeniden bağlanır. y ilk tam sayı nesnesine bağlı kalır.
04|2.5|Kullanıcı input() çağrısına 12 yazar. s = input() ve ardından print(s * 2) çalışırsa ne yazılır?|24|14|12 12|Hata oluşur|1212|E|input metin döndürür. Bir metni 2 ile çarpmak metni iki kez birleştirir.
05|3.1|Bu kod hangi harfi yazar?↵n = 18↵if n % 3 == 0:↵    print("K")↵elif n % 2 == 0:↵    print("L")↵else:↵    print("M")|K|L|M|K ve L|Hiçbiri|A|İlk koşul doğru olduğu için elif ve else çalışmaz.
06|3.6|Bu kod ne yazdırır?↵s = 0↵for n in range(2, 9, 3):↵    s += n↵print(s)|7|10|15|17|24|C|range 2, 5 ve 8’i üretir. Toplam 15’tir.
07|4.2|Bu kod ne yazdırır?↵def bedel(adet, fiyat=3):↵    return adet * fiyat↵print(bedel(4) + bedel(2, 5))|9|12|16|20|22|E|İlk çağrı 12, ikinci çağrı 10 döndürür.
08|4.3|Bu kod ne yazdırır?↵x = 6↵def hesapla():↵    x = 9↵    return x↵print(hesapla(), x)|9 6|9 9|6 9|6 6|NameError|A|Fonksiyondaki x yereldir. Modüldeki x’in değeri 6 kalır.
09|5.1|a=[1,2]; a.extend([3,4]); print(len(a)) ne yazdırır?|2|4|3|5|TypeError|B|extend, 3 ve 4’ü ayrı ayrı ekler. Dört öğe kalır.
10|5.3|[n+1 for n in [2,5,8] if n % 2 == 0] hangi listeyi verir?|[2,8]|[3,6,9]|[3,9]|[6]|[]|C|Çift olan 2 ve 8 seçilir ve her birine 1 eklenir.
11|6.2|json.loads('[4, 8]') çağrısı hangi türü döndürür?|tuple|set|dict|list|str|D|JSON dizisi Python listesine ayrıştırılır.
12|6.3|Bir try bloğu ya normal tamamlanıyor ya da istisna ilgili except bloğunda yakalanıyor. Hangi blok iki durumda da çalışır?|Sadece except|İlk if dalı|Fonksiyonun ilk satırı|Hiçbiri|finally|E|finally, normal tamamlanmada ve istisna durumunda temizlik için çalışır.
13|7.3|Bir sınıf örneği oluşturulurken örneğin ilk özelliklerini hangi yöntem yaygın olarak başlatır?|__init__|__str__|__len__|__add__|__hash__|A|__init__ oluşturulan örneğe başlangıç durumunu atar.
14|7.2|Bir sınıfın maliyet hesabını, çağıranın alan gibi okuyabileceği bir nitelikle sunan dekoratör nedir?|@staticmethod|@property|@classmethod|@dataclass|@abstractmethod|B|property yöntem çağrısını nitelik erişimi biçiminde sunar.
15|8.1|Bir alt sınıf, geçersiz kıldığı yöntemde çözümleme sırasındaki sonraki uygulamayı da çağıracak. Hangi araç kullanılır?|staticmethod|isinstance|super()|property|lambda|C|super çözümleme sırasının sonraki uygun sınıfına erişir.
16|8.3|Bir sepet nesnesi len(sepet) çağrısına ürün sayısıyla yanıt vermeli. Hangi özel yöntem tanımlanır?|__iter__|__add__|__repr__|__len__|__bool__|D|len işleminin veri modeli karşılığı __len__ yöntemidir.
17|5.2|Bu Python kodu ne yazdırır?↵stok = {"elma": 4, "armut": 2}↵print(stok.get("muz", 0) + stok["elma"])|0|2|4|6|KeyError|C|stok.get("muz", 0) anahtar yoksa 0 döndürür; 0 + 4 = 4 yazdırılır.
18|5.6|a = {1, 2, 3}; b = {3, 4}; print(len(a.union(b))) çıktısı nedir?|2|3|4|5|TypeError|C|Birleşim kümesi {1, 2, 3, 4} dört benzersiz öğe içerir.
19|6.3|Bu Python kodu ne yazdırır?↵try:↵    x = int("10")↵except ValueError:↵    x = 0↵else:↵    x += 5↵print(x)|0|10|15|ValueError|None|C|İstisna oluşmadığı için except atlanır, else bloğu çalışır ve x=15 olur.
20|6.1|Python’da with open("notlar.txt", "r", encoding="utf-8") as f: yapısının temel avantajı nedir?|Dosyayı otomatik ikili biçime çevirmesi|Blok bitince hata olsa bile dosyayı kapatması|Dosyayı otomatik şifrelemesi|Yalnızca JSON dosyalarını okuması|Belleği sıfırlaması|B|Bağlam yöneticisi (with), blok tamamlandığında veya hata oluştuğunda dosyayı güvenli biçimde kapatır.
21|7.5|Bir sınıfta tüm nesneler arasında paylaşılan bir sayaç tanımlamak için değişken nerede tanımlanmalıdır?|Yalnızca __init__ içinde self ile|Sınıf gövdesinde metotların dışında|try bloğunun içinde|Dosyanın en altında|lambda ifadesinde|B|Sınıf gövdesinde tanımlanan nitelikler sınıf niteliğidir ve tüm örneklerce paylaşılır.
22|7.3|Bu Python kodu ne yazdırır?↵class Urun:↵    def __init__(self, fiyat):↵        self.fiyat = fiyat * 2↵u = Urun(15)↵print(u.fiyat)|15|2|30|17|TypeError|C|Nesne oluşturulurken __init__ çalışır ve u.fiyat niteliğine 15 * 2 = 30 atanır.
23|8.6|Çoklu kalıtımda Python’ın bir metodun hangi sırayla aranacağını belirleyen mekanizması nedir?|PEP 8|MRO (Method Resolution Order)|GIL|JSON|pip|B|MRO (Yöntem Çözümleme Sırası), kalıtım hiyerarşisinde hangi üst sınıfın önce aranacağını belirler.
24|8.3|Bir sınıfın print(nesne) ile kullanıcı dostu biçimde yazdırılabilmesi için hangi özel metot tanımlanır?|__len__|__init__|__str__|__eq__|__call__|C|__str__ metodu nesnenin okunabilir metin temsilini döndürür.
`,
algorithms: `
01|1.1|Bir tarif “uygun görünene kadar su ekle” diyor ama uygunluğu ölçme kuralı vermiyor. Hangi algoritma özelliği eksik?|Çıktı tipi|Kesinlik|Girdi sayısı|Bellek kullanımı|Çalışma dili|B|Uygulayanın yorumuna bağlı kalan adım yeterince kesin tanımlanmamıştır.
02|1.2|Her açık çağrı 16 bayt ek bellek kullanıyor. En derin anda 7 çağrı açıksa bu çağrılar kaç bayt tutar?|16|23|56|112|128|D|Aynı anda açık olan yedi çağrının her biri 16 bayt tutar. 7·16=112.
03|2.4|Gelen görevler eklenme sırasıyla işlenecek. İlk eklenen ilk çıkıyorsa hangi yapı uygundur?|Yığın|Ağaç|FIFO kuyruk|Küme|Kök düğümü|C|FIFO, ilk eklenen öğenin ilk çıkarıldığı kuyruk disiplinidir.
04|2.5|Yönlü grafın yalnız K→L ve M→L kenarları var. L’nin giriş derecesi kaçtır?|0|1|3|2|4|D|K ve M’den L’ye gelen iki kenar vardır.
05|3.2|İndirim programından önce müşteri türü, indirim koşulları ve beklenen çıktı belirleniyor. Hangi aşamadır?|Problemi çözümleme|Kod üretimi|Derleme|Sürüm yayımlama|Kullanım ölçümü|A|Girdileri, koşulları ve beklenen sonucu belirlemek problem çözümleme işidir.
06|3.4|Akış şemasında “stok > 0 mı?” sorusundan iki yol ayrılıyor. Bu adım hangi sembolle gösterilir?|Dikdörtgen|Oval|Paralelkenar|Çember|Eşkenar dörtgen|E|Farklı sonuçlara ayrılan karar koşulu eşkenar dörtgenle gösterilir.
07|4.4|Sayaç 2’den başlıyor. Sayaç < 10 oldukça önce değer yazılıyor, sonra 3 artırılıyor. Hangi değerler yazılır?|2, 5, 8|2, 5, 8, 11|5, 8, 11|3, 6, 9|2, 3, 4|A|2, 5 ve 8 koşulu sağlar. 11’de yeni tur başlamaz.
08|4.5|Dış döngü 4 tur çalışıyor. Her turda iç döngü 3 öğe geziyor ve ilk öğeyi continue ile atlıyor. Atlamanın altındaki komut kaç kez çalışır?|3|4|7|8|12|D|Her dış turda 2 öğe işlenir. 4·2=8.
09|5.1|İşlem sayısı T(n)=5n²+20n+4. Hangi gösterim sıkı asimptotik sınırdır?|Θ(1)|Θ(n)|Θ(n²)|Θ(n³)|Θ(log n)|C|Büyük girdide en yüksek dereceli n² terimi büyüme sınıfını belirler.
10|5.2|Bir dizi yerinde ters çevrilirken dizi dışında yalnız sabit sayıda sayaç ve geçici değişken tutuluyor. Ek alan nedir?|O(1)|O(log n)|O(n)|O(n²)|O(2ⁿ)|A|Ek değişkenlerin sayısı giriş boyutuyla büyümez.
11|6.5|[2, 4, 6, 9, 11] üzerinde ikili aramada hedef 4 ise ilk karşılaştırmadan sonra hangi değerler adaydır?|6 ve 9|2 ve 4|4 ve 6|9 ve 11|Tüm değerler|B|Ortadaki değer 6’dır. 4 daha küçük olduğu için sol bölüm kalır.
12|6.4|Eş puanlı yarışmacıların kayıt sırası sıralamadan sonra da korunacak. Hangi özellik gerekir?|Yerinde sıralama|Rastgelelik|Böl ve yönet|Özyineleme|Kararlılık|E|Kararlılık, eş anahtarlı kayıtların başlangıç sırasının korunmasıdır.
13|7.1|Tek bağlı X→Y→Z listesinde Y çıkarılıyor. X’in sonraki başvurusu ne olmalıdır?|X|Y|Z|null|Z’nin önceki başvurusu|C|X’in sonraki başvurusu Y’yi atlayıp Z’ye bağlanır.
14|7.5|Kök K, sol çocuk L ve sağ çocuk M olan üç düğümlü ağaçta inorder sırası nedir?|K, L, M|L, K, M|M, K, L|L, M, K|K, M, L|B|Inorder, sol alt ağaçtan sonra kökü, ardından sağ alt ağacı ziyaret eder.
15|8.1|Etiketsiz müşteri kayıtlarını davranış benzerliğine göre gruplamak isteniyor. Hangi görev uygundur?|Hedef tahmini|Etiketli sınıflandırma|Sayısal sıralama|Kümeleme|Kayıt silme|D|Kümeleme benzer kayıtları hazır etiket gerektirmeden bir araya getirir.
16|8.4|Genetik algoritmada iki adayın parçaları birleştirilerek yeni aday üretiliyor. Hangi işlem uygulanır?|Eleme|Mutasyon|Çaprazlama|Yakınsama|Uygunluk ölçümü|C|Çaprazlama ebeveynlerin seçilmiş parçalarını birleştirir.
17|5.3|O(n²) karmaşıklığa sahip bir algoritma n=100 veride 2 ms sürüyorsa, n=1000 veride yaklaşık kaç ms sürmesi beklenir?|20 ms|40 ms|100 ms|200 ms|2000 ms|D|Girdi boyutu 10 katına çıktığında n² nedeniyle çalışma süresi 10²=100 katına çıkar: 2 · 100 = 200 ms.
18|5.5|Aşağıdaki büyüme sınıflarından hangisi büyük n değerleri için en hızlı büyür (en yavaştır)?|O(1)|O(log n)|O(n)|O(n log n)|O(2ⁿ)|E|Üstel büyüme O(2ⁿ), logaritmik, doğrusal ve doğrusal-logaritmik sınıflardan çok daha hızlı büyür.
19|6.3|Büyük ve rastgele sıralı dizilerde ortalama O(n log n) performansıyla tercih edilen böl-yönet sıralama algoritması hangisidir?|Kabarcık sıralama|Seçmeli sıralama|Birleştirmeli sıralama (Merge Sort)|Doğrusal arama|Saymalı arama|C|Merge Sort diziyi ikiye bölüp sıralı birleştirerek her durumda O(n log n) zaman karmaşıklığı sunar.
20|6.1|Eklemeli sıralama (Insertion Sort) hangi durumda en iyi performansı olan O(n) sürede tamamlanır?|Dizi tamamen ters sıralıysa|Dizi zaten sıralıysa|Tüm elemanlar rastgeleyse|Dizi boyutu çiftse|Pivot en küçük seçilirse|B|Zaten sıralı dizide iç döngü kaydırma yapmaz ve doğrusal O(n) zamanda biter.
21|7.3|8 düğümlü bağlantılı bir ağaçta (kök dahil) toplam kaç kenar (bağlantı) bulunur?|6|7|8|9|16|B|Her ağaçta kenar sayısı düğüm sayısının 1 eksiğidir: 8 − 1 = 7 kenar.
22|7.5|Ağaç gezinmesinde kök düğümün en son ziyaret edildiği gezinme türü hangisidir?|Preorder|Inorder|Postorder|BFS|Seviye sırası|C|Postorder (sol → sağ → kök) stratejisinde kök düğüm en son işlenir.
23|8.2|Karar ağacı algoritmasında veriyi bölerken hangi özellik seçilir?|En çok belirsizliği (entropiyi) azaltan|Alfabetik olarak ilk gelen|En az veri içeren|Sadece metin türündeki|Rastgele seçilen|A|Karar ağaçları düğümlerde bilgi kazancını en üst düzeye çıkaran (entropiyi en çok düşüren) özelliği seçer.
24|8.5|Şifreleme için aynı gizli anahtarın hem gönderici hem alıcı tarafından kullanıldığı yaklaşım hangisidir?|Simetrik şifreleme|Asimetrik şifreleme|Özetleme (Hash)|Sıkıştırma|Karar ağacı|A|Simetrik şifrelemede şifreleme ve şifre çözme işlemleri aynı gizli anahtarla yapılır.
`,
structures: `
01|1.4|C# ile 64 bit işaretli tamsayı saklanacak. Hangi anahtar sözcük uygundur?|int|ulong|long|float|bool|C|long, System.Int64 türünün takma adıdır.
02|1.6|Hedef ilk öğede bulunduğunda duran doğrusal aramanın en iyi durumunda kaç karşılaştırma yapılır?|1|n−1|n|n²|0|A|İlk öğe hedefse tek karşılaştırma yeterlidir.
03|2.2|C# ifadesi new int[3][] ile oluşturulan dış dizi için hangisi doğrudur?|Alt dizilerin uzunluğu zorunlu olarak 3’tür|Tek tamsayı içerir|Dikdörtgen bir dizidir|Üç elemanı ayrı dizilere başvurabilir|Her elemanı anahtar–değer çiftidir|D|Bu bir düzensiz dizidir. Alt diziler farklı uzunluklarda olabilir.
04|2.4|Boş C# HashSet<int> yapısına 2, 3, 2 ve 4 sırasıyla ekleniyor. Count nedir?|2|3|4|5|0|B|Yinelenen 2 ikinci kez saklanmaz. Üç farklı üye kalır.
05|3.1|Yığına “kırmızı”, “mavi” ve “yeşil” sırasıyla ekleniyor. Bir Pop’tan sonra Peek ne döndürür?|kırmızı|yeşil|mavi|null|Boş yığın hatası|C|Pop en üstteki yeşili çıkarır. Yeni tepe mavidir.
06|3.2|Kuyruğa 4, 8 ve 9 ekleniyor. İki Dequeue işleminden sonra Peek ne döndürür?|9|8|4|2|0|A|FIFO sırasıyla 4 ve 8 çıkar. Önde 9 kalır.
07|4.3|İki sıralama yönteminin karşılaştırma sayısını ölçerken en adil düzen hangisidir?|Farklı boyutlu girdiler|Yöntemlerden birine önceden sıralı girdi|Yalnız hata sayısını tutmak|Yöntemlere farklı karşılaştırma kuralları vermek|İkisine aynı verinin ayrı kopyasını vermek|E|Eşdeğer girdi ve aynı karşılaştırma kuralıyla farkın yöntemden gelmesi sağlanır.
08|4.4|[9, 2, 6, 1] dizisinde artan seçmeli sıralamanın ilk turunda en küçük öğe baştakiyle yer değiştiriyor. Sonuç nedir?|[1, 2, 6, 9]|[2, 6, 1, 9]|[1, 9, 2, 6]|[2, 9, 6, 1]|[9, 2, 1, 6]|A|1 ve 9 yer değiştirir. Ortadaki 2 ve 6 aynı yerde kalır.
09|5.1|[5, 1, 7, 3, 9] dizisinde 3’ü baştan arayan doğrusal arama kaç karşılaştırma yapar?|2|3|4|5|1|C|Hedef dördüncü öğedir. İlk üçü de sırasıyla denetlenir.
10|5.4|İkili aramada düşük indis 3, yüksek indis 10. Aşağı yuvarlanan orta indis nedir?|5|6|7|8|9|B|Orta indis 3 + floor((10−3)/2)=6.
11|6.1|Tek bağlı A→B→C listesinde B silinince A’nın sonraki başvurusu nereye gider?|B|A|null|C|Baştaki düğüme|D|B’yi atlamak için A doğrudan C’ye bağlanır.
12|6.2|Bir düğümden hem doğrudan önceki hem de sonraki düğüme geçmek için hangi yapı uygundur?|Dizi yığını|Tek bağlı liste|FIFO kuyruk|Salt okunur liste|Çift bağlı liste|E|Çift bağlı düğümler iki yönde de bağlantı taşır.
13|7.3|Kökü 8 olan ikili arama ağacında 12 aranıyor. İlk olarak nereye gidilir?|Sağ alt ağaca|Sol alt ağaca|Kökte durulur|En soldaki yaprağa|Arama yapılamaz|A|12, kökün anahtarı 8’den büyük olduğu için sağ tarafa gidilir.
14|7.6|Kök R’nin sol çocuğu P, sağ çocuğu S. Postorder sırası nedir?|R, P, S|P, R, S|P, S, R|S, R, P|R, S, P|C|Postorder önce sol ve sağ çocukları, en son kökü ziyaret eder.
15|8.1|Yönsüz bir grafın bütün kenarları X–A, X–B ve X–C’dir. X’in derecesi kaçtır?|2|3|4|0|1|B|X’e değen üç kenar vardır.
16|8.2|Ağırlıksız grafta bir başlangıçtan en az kenarla ulaşılabilen yolları bulmak için hangi strateji uygundur?|Önce en derin dala gitme|Düğümleri alfabetik sıralama|Yalnız en küçük dereceli düğüme gitme|Önce genişlik araması (BFS)|Kenarları rastgele silme|D|BFS, başlangıca uzaklığı aynı olan düğümleri aynı katmanda işler.
17|5.2|1024 elemanlı sıralı bir dizide ikili arama (Binary Search) en fazla yaklaşık kaç karşılaştırma yapar?|10|64|128|512|1024|A|log₂(1024) = 10 olduğundan ikili arama en kötü durumda yaklaşık 10–11 adımda sonuca ulaşır.
18|5.1|Sırasız bir dizide hedef öğenin mutlaka bulunması için hangi arama algoritması kullanılabilir?|Yalnızca ikili arama|Doğrusal (ardışık) arama|Üçlü arama|İkili arama ağacı araması|Atlamalı arama|B|İkili ve üçlü arama sıralı veri gerektirir; sırasız dizide doğrusal arama kullanılır.
19|6.3|Tek bağlı bir listenin en başına O(1) sürede yeni bir düğüm eklerken ne güncellenir?|Yalnızca son düğümün verisi|Yeni düğümün next’i eski head’e, head yeni düğüme atanır|Tüm dizi sağa kaydırılır|Ortadaki düğüm silinir|Bellek iki katına çıkarılır|B|Yeni düğüm eski baş düğümü işaret eder ve head güncellenir; bu sabit O(1) zamanlıdır.
20|6.5|Çift bağlı bir listede bir düğümü silmek için neden yalnızca kendisinin referansı yeterli olabilir?|Çünkü hem prev hem next işaretçilerine sahiptir|Çünkü dizide indis tutar|Çünkü yalnızca baştan silinir|Çünkü hiç işaretçi kullanmaz|Çünkü kuyruk gibi çalışır|A|Düğüm kendi prev ve next bağlarını bildiğinden önceki ve sonraki düğümler doğrudan birbirine bağlanabilir.
21|7.3|Bir ikili arama ağacının (BST) elemanlarını küçükten büyüğe sıralı olarak almak için hangi gezinme kullanılır?|Preorder|Inorder|Postorder|DFS|Rastgele gezinme|B|BST’de sol < kök < sağ kuralı nedeniyle Inorder (sol–kök–sağ) gezinme sıralı çıktı verir.
22|7.4|BST’ye elemanlar tamamen sıralı (1, 2, 3, 4, 5) eklenirse ağaç nasıl bozulur ve AVL neyi önler?|Yalnız sağa uzayan bağlı listeye dönüşür; AVL döndürmelerle dengeyi korur|Tam ikili ağaç olur; AVL yüksekliği artırır|Kök silinir; AVL kökü gizler|Diziye dönüşür; AVL sıralamayı bozar|Kenarlar kaybolur; AVL kenar siler|A|Sıralı ekleme BST’yi O(n) yüksekliğe bozar; AVL ağaçları rotasyonlarla yüksekliği O(log n) tutar.
23|8.4|n düğümlü yoğun (çok kenarlı) bir grafın iki düğüm arasındaki kenar varlığını O(1) sürede sorgulamak için hangi temsil uygundur?|Komşuluk listesi|Bitişiklik (komşuluk) matrisi|Tek bağlı liste|Yığın|Kuyruk|B|Bitişiklik matrisinde A[i][j] hücresine doğrudan erişim O(1) sürede kenar bilgisini verir.
24|8.5|Derinlik öncelikli arama (DFS) grafı gezerken hangi veri yapısının mantığını kullanır?|Öncelik kuyruğu|FIFO Kuyruk|Yığın (Stack) veya özyineleme|Sözlük|Küme|C|DFS en derin dala inip geri döndüğü için LIFO (Yığın / çağrı yığını) mantığıyla çalışır.
`,
};

export const examPractice: Record<string, Question[]> = Object.fromEntries(
  Object.entries(material).map(([course, content]) => [course, content.trim().split('\n').map(line => {
    const [number, module, q, a, b, c, d, e, key, explanation] = line.split('|');
    return { id: 'sinav-ornek-' + number, module, kind: 'Sınav benzeri', q: q.replaceAll('↵', '\n'),
      opts: [a, b, c, d, e], correct: 'ABCDE'.indexOf(key), explanation };
  })]),
);
