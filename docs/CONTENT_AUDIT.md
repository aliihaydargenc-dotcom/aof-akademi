# İçerik denetimi

`npm run audit:content` kullandığı dosyalardan aşağıdaki sayıları üretir. Mevcut ders JSON dosyalarında 1.200 soru ve önceki yanıt indisleri korunmuştur. Ek alıştırmalar `src/data/exercises.ts` içinde ayrı ve kalıcı kimlik alır.

| Ders | Ünite | Alt konu/kart | Eski soru | Ek soru | Laboratuvar |
|---|---:|---:|---:|---:|---:|
| Python ile Programlama | 8 | 59 | 240 | 40 | 5 |
| Algoritmalar | 8 | 40 | 240 | 40 | 4 |
| Veri Yapıları | 8 | 41 | 240 | 40 | 4 |
| Yapay Zekâ için Matematik | 8 | 40 | 240 | 40 | 6 |
| Yapay Zekâya Giriş | 8 | 40 | 240 | 40 | 4 |
| **Toplam** | **40** | **220** | **1.200** | **200** | **23** |

Denetim kimlikleri, ders içi aynı soru cümlelerini, şık benzersizliğini, doğru şık aralığını, çözümleri, modül bağlantılarını ve yeni cevap formatlarının puanlanabilirliğini kontrol eder. Python kontrolü 54 çalıştırılabilir örneği çalıştırdı. Dört kabuk örneği çalıştırılmadı ve tip hatasını konu alan örnek beklenen istisnayla geçti. Sayısal alıştırmalar yazılı sonuç, ondalık virgül desteği ve mutlak tolerans ile değerlendirilir. Yapısal ve puanlama kontrolleri tek tek eski soruların resmî kaynakla editoryal karşılaştırmasını içermez.

Dersler mevcut Anadolu Üniversitesi AÖF künyelerini kullanır. Algoritmalar ve Yapay Zekâya Giriş için mevcut içerikte içindekiler denetimi kayıtlıdır. Yeni alıştırmalar AÖF Akademi ders kavramları üzerinden hazırlanmış özgün sorulardır. Laboratuvarlarda küçük sentetik örnekler kullanılmıştır. Harici ders dosyası veya veri seti eklenmemiştir.

İlk denetimde Matematik 5–8. üniteler ek çalışma olarak işaretlenmişti. Kitap bölümleri sağlandıktan sonra kapsam güncellendi. Deneme süreleri ve puanlama seçenekleri kişisel çalışma ayarlarıdır.

## 8 Aralık 2026 doğrulaması

Anadolu Üniversitesi Yapay Zekâ Destekli Kodlama programının 2026–2027 kataloğunda beş ders de birinci yarıyıl zorunlu dersidir. İlan edilen güz sınav kapsamı beşinde de ara sınav için 1–4, dönem sonu için 1–8. ünitelerdir. Üniversite kataloğundaki BİL207U konu başlıkları uygulamanın sekiz ünite başlığıyla örtüşür. Resmî sorumluluk ilanı YZE103U için 5–8. ünitelerin final kapsamında olduğunu doğrular. Uygulamadaki 5–8. ünite metinleri daha sonra kullanıcı tarafından sağlanan kitap bölümleriyle karşılaştırıldı.

| Uygulamadaki ders | Resmî kod | AKTS |
|---|---|---:|
| Python ile Programlama | YZE105U | 5 |
| Algoritmalar | BİL113U | 5 |
| Veri Yapıları | BİL207U | 5 |
| Yapay Zekâ için Matematik | YZE103U | 6 |
| Yapay Zekâya Giriş | YZE101U | 6 |

[2026–2027 ders kataloğu](https://abp.anadolu.edu.tr/tr/pdf/dersKatalog/2216/2026) · [Güz dönemi sınav sorumluluk üniteleri](https://www.anadolu.edu.tr/uploads/anadolu/ckfinder/aof/files/2026-2027%20Gu%CC%88z%20Do%CC%88nemi%20S%C4%B1nav%20Sorumluluk%20U%CC%88niteleri-v02%20(1).pdf) · [BİL207U ders planı](https://abp.anadolu.edu.tr/en/pdf/dersBilgi/265503)

Üniversite sınav sayfasında ders başına 20 soru ve 30 dakika yer alır. Beş seçenekli testlerde net doğru sayısından yanlış sayısının dörtte biri çıkarılarak bulunur. Güz ve baharda ara sınav ile dönem sonu sınavı, yaz okulunda tek sınav yapılır. Standart başarı notu hesabında ara sınav %30, dönem sonu %70 ağırlıklıdır. Ders veya program istisnaları için üniversitenin ilanı geçerlidir. Uygulamadaki karma denemeler ve ayarlar kişisel çalışma içindir.

[Anadolu Üniversitesi sınavlar](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavlar) · [Öğrenci değerlendirme sistemi](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/ogrenci-degerlendirme-sistemi)

Tüm 1.400 kayıt yapısal ve puanlama denetiminden geçti. Doğru seçenek metni çözümde başlık olarak kullanılan 800 kaydın anahtarları açıklamayla tutarlı. Eşleştirme ve sıralama seçeneklerinin bütünlüğü de denetlendi. Python gösterimi, boş kuyruk varsayımı, sıralamanın yönü, sayacın durma koşulu, Dartmouth yanıt varyantı, C# küme yöntemlerinin yerinde değişiklik yapması ve matematikte vektör ölçüsü gibi seçili ifadeler düzeltildi. Eski 1.200 sorunun kimlikleri ve seçenek indisleri korunmuştur. Bankanın tamamı için madde bazında bağımsız alan doğrulaması ve tam ders kitabı karşılaştırması açık kalır.


## Kitap bölümleri ve özgün sınav benzeri sorular

YZE103U kitap PDF’lerinin 5–8. üniteleri uygulamadaki karşılıklarıyla karşılaştırıldı. Ders sekiz ünite olarak korunur. Bölüm numaraları kitapla eşleştirildi. Gauss eleme, koşullu olasılık/Bayes ve sayısal integral içeren mevcut modüller ek çalışma olarak belirtilir.

| Ünite | Kitapla eşleştirilen ana konular |
|---|---|
| 5 | Matris türleri, matris işlemleri, transpoz, determinant, ters matris ve doğrusal sistemler |
| 6 | Veri düzenleme, merkezi eğilim, yayılım, olaylar ve temel olasılık |
| 7 | Limit, süreklilik, türev kuralları, ekstremumlar ve gradyan inişi |
| 8 | Belirsiz ve belirli integral, temel kurallar, kalkülüsün temel teoremi ve alan |

2026–2027 güz ara sınavı kitapçıkları, beş ders için soru biçimi kaynağı olarak incelendi. YZE103U ve YZE101U’nun yinelenen dosyaları tek kaynak sayıldı. Özgün pratik soruları, vize biçimlerini her dersin sekiz ünitesine uygular. Her üniteye beş seçenekli, açıklamalı iki soru eklenmiştir. Resmî vize kapsamı 1–4’tür.

| Ders | Örnek alınan soru biçimleri |
|---|---|
| Matematik | İşlem sonucu, veri temsil boyutu, önerme, fonksiyon ve vektör yorumlama |
| Python | Kod çıktısı, istisna, dil kuralı ve tür/kapsam seçimi |
| Algoritmalar | Adım izleme, yapı seçimi, akış şeması ve maliyet hesabı |
| Veri Yapıları | C# türü ve yöntem seçimi, yapı davranışı ve işlemin ara sonucu |
| Yapay Zekâya Giriş | Kısa senaryodan yaklaşım, kavram, veri türü ve etik risk seçimi |

Resmî kitapçıklara dersin eKampüs sayfasından ulaşılır. Sınav benzeri sorular ekranı cihazdan seçilen PDF’yi yerel olarak açabilir. Soru bankasının tamamının madde bazında bağımsız alan doğrulaması açık kalır.

[Anadolu Üniversitesi eKampüs](https://ekampus.anadolu.edu.tr/)

## Devralma kontrolü: yeni set ve Matematik 5–8

- Yeni setin 80 özgün sorusu (5 ders × 8 ünite × 2 soru), soru kökü, seçenek, doğru yanıt ve çözüm bakımından ayrı ayrı okundu. İlk 80 sorunun yanıt anahtarı ve beş dersin ünite kapsamı otomatik testte sabitlendi. İleride yeni soru eklenmesini engellemez.
- Matematik 5–8'in 120 eski sorusunda soru kökü ve doğru seçenek ayrıca kontrol edildi. Determinantın geometrik alan/hacim ölçeği mutlak değerdir. 1/x'in ters türevi, sıfırı içermeyen aralıklarda ln|x| + C’dir; yanıltıcı “logaritmik integral” terimi kaldırıldı. Mevcut soru kimlikleri ve cevap indisleri değişmedi.
- Ekranda 1–4 resmî vize kapsamı ile 1–8 üniteli pratik seti ayrıldı. Cihazdan açılan kitapçığa ilişkin PDF testi, seçilen dosya içeriğinin yerel bağlantıdan aynen okunabildiğini de kontrol eder.
- Bu kontrol, eski bankanın diğer maddelerinin tamamının resmî kitaplar veya vize PDF’leriyle tek tek karşılaştırıldığı anlamına gelmez. Üniversite kitapçıkları uygulama paketinde yer almaz. Serbest Python çalıştırma kapalı kalır.
