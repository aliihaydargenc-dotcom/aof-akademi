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

Matematik 5–8. ünitelerin tam resmî metni doğrulanmadığı için 140 soru ek çalışma durumundadır. Bu üniteler matematik denemesi varsayılan kapsamına alınmaz. Kullanıcı bunları isteğe bağlı seçebilir. Deneme süreleri ve puanlama seçenekleri kişisel çalışma ayarlarıdır.

## 8 Aralık 2026 doğrulaması

Anadolu Üniversitesi Yapay Zekâ Destekli Kodlama programının 2026–2027 kataloğunda beş ders de birinci yarıyıl zorunlu dersidir. İlan edilen güz sınav kapsamı beşinde de ara sınav için 1–4, dönem sonu için 1–8. ünitelerdir. Üniversite kataloğundaki BİL207U konu başlıkları uygulamanın sekiz ünite başlığıyla örtüşür. Resmî sorumluluk ilanı YZE103U için 5–8. ünitelerin final kapsamında olduğunu doğrular. Uygulamadaki 5–8. ünite metinleri ve 140 soru, kitabın tam metniyle karşılaştırma tamamlanana kadar ek çalışma olarak işaretlenir.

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
