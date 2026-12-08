# Test raporu

8 Aralık 2026. Node.js 22.23.5, Next.js 16.5.1 ve Chromium 156 kullanıldı. Başlangıç karşılaştırması `edc04d4` sürümüdür. Test verileri sentetiktir.

| Kontrol | Gerçek sonuç |
|---|---|
| `npm test` | 30 geçti, 0 başarısız, 0 atlandı |
| `npm run typecheck` | Geçti |
| `npm run audit:content` | 1.400 soru denetlendi, yapısal hata yok |
| `python3 scripts/check-python.py` | 54 Python örneği geçti, dört kabuk örneği kapsam dışında |
| `npm run build` | Başarılı. Uygulama, beş ayrı ders veri uç noktası ve manifest üretildi. |
| `npm audit --omit=dev` | 0 bildirilen açık |
| `npm run test:browser` | 320, 360, 390, 768, 1024 ve 1440 px. Eski işaretin aktarımı, klavye, tarayıcı geri/ileri, ders, örnek, soru, analiz, laboratuvar, tekrar, deneme, harita ve ayarlar geçti. |
| `npm run test:exam` | Yanıt yenilemede korundu. Tarayıcı saati ilerletilince deneme bitti ve tek olay puanlandı. |
| `npm run test:offline` | Chromium ağ kapalı bağlamında yeniden açma, önceden indirilen ders, laboratuvar, soru, deneme ve yenileme geçti. İkinci bağlama iki içe aktarım tek yanıt olayı bıraktı. Bozuk dosya reddedildi. |
| `node tests/update-browser.cjs` | Yerel üretim sunucusunda, sürüm işaretçisi değişince yeni servis çalışanı açık denemenin bitmesini bekledi. Etkinleştirme sonrası deneme geçmişi korundu. |

Tarayıcı geri/ileri testi okuyucu ile çözümlü örnek arasında gerçek geçmiş hareketi yapar. Erişilebilirlik otomasyonu tam WCAG uygunluk denetiminin yerine geçmez. Ekran okuyucu, Firefox, WebKit ve fiziksel cihaz testi yapılmadı. Çevrimdışı senaryoda Chromium bağlamı ağ erişimine kapatıldı. Fiziksel ağ bağlantısı ve dış dağıtım değişmedi.

Üretim derlemesi incelenirken ilk çevrimdışı laboratuvar testi farklı bir dinamik parçanın eksik olduğunu gösterdi. Laboratuvar açma ve indirme aynı yükleyiciye bağlandıktan sonra çevrimdışı test geçti.

## Erişilebilirlik ve performans

axe-core taraması 390, 768 ve 1440 px genişliklerinde ana ekran, okuyucu, soru, laboratuvar, analiz, tekrar, harita, deneme ayarları ve veri ayarları üzerinde çalıştı. Başlangıçta bildirilen marka ve geri düğmesi etiket uyuşmazlıkları son taramada görülmedi.

Aynı bulut ortamında, throttling olmadan yeni Chromium bağlamlarında ölçülen değerler:

| Genişlik | Ana sayfa LCP | Okuyucu LCP | Ana sayfa / okuyucu CLS |
|---:|---:|---:|---:|
| 390 px | 248 ms | 140 ms | 0 / 0 |
| 768 px | 464 ms | 204 ms | 0 / 0,0034 |
| 1440 px | 244 ms | 136 ms | 0 / 0,0615 |

Ana sayfanın kodlanmış JavaScript aktarımı başlangıçta 365 KiB, son ölçümde 190 KiB. İlk seçili ders ayrıca 64 KiB JSON olarak gelir. Başlangıç ana sayfa LCP ölçümleri 220–460 ms aralığındaydı. Son ölçümden elde edilen süreler tek çalıştırma sonuçlarıdır. INP ve gerçek kullanıcı ölçümü alınmadı.

## Final stabilizasyonu

- `npm test` kapsamında soru türü hâkimiyeti ve tamamlanmış eski denemenin geçmişe tek kez alınması için regresyon kontrolleri bulunur.
- `npm run test:browser` altı ekran genişliğinde çalışır. Eski Python ve Matematik kayıtlarının tarayıcıda IndexedDB’ye alınmasını, cevap indislerinin korunmasını, okuma ve yer imi kayıtlarını, yeni denemeden sonra eski deneme sonucuna erişimi kontrol eder.
- Analiz ve deneme ayarları, Chromium’da dört genişlikte (320, 390, 768 ve 1440 px) açık ve koyu temada incelendi. 16 axe-core taramasında ihlal ve yatay taşma görülmedi. Impeccable kaynak tarayıcısı değişen arayüz dosyalarında bulgu üretmedi. 390 px işlenmiş görünümde ders üst etiketinin 0,06 em harf aralığı ve açıklamadaki tek sözcüklü son satır raporlandı. Üst etiket mevcut tipografik hiyerarşinin parçasıdır.
- Firefox, WebKit ve Chromium için PR üzerinde Ubuntu 24.04 Playwright matrisi çalışır. Matris ekran akışını, zamanlı denemeyi ve çevrimdışı yedek aktarımını çalıştırır.
- Vercel önizlemesinde HTML, ders JSON’u, uygulama bildirimi, servis çalışanı ve derleme sürümü HTTP üzerinden kontrol edilir. Tam tarayıcı akışları yerel ve GitHub Actions üretim derlemesinde çalışır.
