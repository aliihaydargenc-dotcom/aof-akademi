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

Matematik 5–8. ünitelerin tam resmî metni doğrulanmadığı için 140 soru ek çalışma durumundadır. Bu üniteler matematik denemesi varsayılan kapsamına alınmaz. Kullanıcı bunları isteğe bağlı seçebilir. Vize, final ve bütünleme süresi ile puanlama kuralları resmî AÖF ilanı olarak sunulmaz.
