# AÖF Akademi v2.3 — Kısmi kalite revizyonu / 10.12.2026

## Yapılanlar
- Soru bankası, sınav benzeri pratik, tekrar, yanlışlar, işaretliler, Duo ve ders mini kontrolleri için deterministik görüntüleme sırası. Seçim, doğru cevap ve açıklamalar kanonik indekslerle değerlendirilir; ekrandaki harf yalnızca gösterimdir. Eski sınavların kilitli sırası, veri şeması, soru ID'leri ve XP kayıt anahtarları değiştirilmedi.
- Mini kontrol, başka konudan rastgele soru seçmez ve çok satırlı kodu eksiksiz gösterir.
- Kaynak bağlantısı, bütün soruların akademik açıdan doğrulandığı anlamına gelmez; ekranda bu sınırlama belirtildi.
- Vercel derleme komutuna typecheck, birim test ve içerik denetimi kapısı eklendi. Paket sürümü 0.2.3, derleme kimliği güncellendi.

## Bağımsız doğrulama
- 2.145 kayıt (5 × 429; ders başına 405 bankada, 24 ek sınav pratiğinde): yapısal denetimde 0 hata (`V23_CONTENT_AUDIT.json`).
- 600 yeni soru: kaynak kimliği, konu eşleme, beş seçenek, açıklama, zorluk yapısı doğrulandı (`scripts/verify-final-bank.py`).
- 41/41 birim testi başarılı. NPM ağ hatası yüzünden normal `npm test` komutu çalışmadı: kurulu TypeScript ile geçici CommonJS JS çıktısı oluşturuldu, testlerin import yolları ve import.meta.url yalnızca geçici çıktıda uyumlandı; Node 22 ile test edildi (`V23_UNIT_TESTS.txt`). Tam tip denetimi veya Next.js üretim derlemesi yerine geçmez.
- Python 3.13.5 ile yeni bankadaki 103 çok satırlı kod sorusunun çıktısı, kaynak kodlarındaki import ve çağrılar incelendikten sonra kontrollü geçici dizinde ayrı ad alanlarında çalıştırılarak karşılaştırıldı: 103/103 tam eşleşme (`V23_PYTHON_OUTPUT_AUDIT.json`). Diğer 17 Python sorusunun kavramsal içeriği ve kalan derslerin akademik cevapları tam denetlenmiş değildir.
- Yeni 120 soru için normal test ekranında A/B/C/D/E dağılımları: Python 35/22/31/18/14, Algoritmalar 24/18/33/23/22, Veri Yapıları 25/19/31/19/26, Matematik 20/32/18/29/21, YZ Giriş 20/30/28/22/20. Ham verideki cevap indeksleri öğrenci kayıtları korunması için değiştirilmedi.
- Beş dersin 2.145 sorusunda ders içi TF-IDF karakter 3–5 gram kosinüs benzerliği >= 0.85: üç aday. Bir ikili ağaç sorusu aynı kavramı ve aynı cevabı tekrar ediyor; iki aday farklı sayılar veya farklı mantık kavramları içeriyor. Kayıtları değiştirmemek için soru silinmedi. Bu sözcüksel tarama anlamsal eşdeğerlik garantisi değildir (`V23_SIMILARITY_CANDIDATES.json`).

## Yayın engelleri / kalan işler
- npm ci: registry.npmjs.org EAI_AGAIN, bağımlılıklar indirilemedi. Normal typecheck, npm test, Next.js build ve Playwright mobil/sınav/offline testleri yeniden çalıştırılamadı.
- Vercel projesi aof-akademi bulundu; mevcut proje framework ayarı Vite, paket Next.js. Mevcut production deployment READY; yeni sürüm deploy edilmedi.
- GitHub main paket.json mevcut, ancak src/DuoPractice.tsx, src/LessonReader.tsx, src/data/final-questions-2026.json ve src/data/final-exams.ts okumaları 404 döndü. Eksik dalın üretime gönderilmesi güvenli değil. Bu ZIP kaynak paketinin tamamını içerir; ana dala veya Vercel'e aktarılmadı.
- Resmî kitapların tam metinleri/ünite ağırlıkları bağımsız denetlenemedi. Matematik dahil diğer derslerde akademik denetim ve açıklama revizyonu tamamlanmadı. Önceki raporlar v2.2 tarihsel sonuçlarıdır, v2.3 yeniden doğrulaması değildir.

## Yayın öncesi kapı
`npm ci`, `npm run typecheck`, `npm test`, `npm run audit:content`, `npm run build`; ardından Playwright browser/exam/offline testleri ve mevcut Vercel projesinin Next.js ayarıyla eşleşen önizleme. Üretim için yalnızca doğrulanmış tam kaynak sürümü kullanılmalı.
