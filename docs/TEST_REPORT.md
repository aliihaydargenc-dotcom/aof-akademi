# Test ve Kalite Doğrulama Raporu (`TEST_REPORT.md`) — v0.3.0

**Tarih:** 10.12.2026  
**Dal:** `feat/visual-interactive-learning`  
**Sürüm:** `0.3.0` (önceki sürüm: `0.2.3`)

## 1. Gerçekleştirilen ve Başarılı Olan Testler

| Kontrol | Komut | Sonuç | Ayrıntı |
|---|---|---|---|
| TypeScript Tip Kontrolü | `npm run typecheck` | **GEÇTİ (0 hata)** | `tsc --noEmit` temiz |
| Birim Testler (Mevcut + Yeni) | `npm test` | **47 / 47 GEÇTİ** | 41 mevcut test + 6 yeni görsel/matematik/hazırlık testi |
| İçerik ve Soru Bankası Denetimi | `npm run audit:content` | **GEÇTİ (0 hata)** | 5 ders, 40 ünite, 220 modül, 2.145 soru doğrulandı |
| Final Soru Bankası Doğrulama | `python3 scripts/verify-final-bank.py` | **GEÇTİ** | 600 yeni final sorusu ve 1.200 temel banka sorusu doğrulandı |
| Python Kod Çıktısı Doğrulama | `python3 scripts/check-python.py` | **GEÇTİ** | 54 Python örneği gerçek Python 3.11.2 ortamında doğrulandı (4 kabuk örneği kapsam dışı) |
| Production Build (Next.js 16) | `npm run build` (Node v22.14.0) | **GEÇTİ (1.86s)** | 9/9 statik rota başarıyla üretildi |

## 2. Paket Boyutu Karşılaştırması (v0.2.3 → v0.3.0)
- **Önceki sürüm (`.next/static`):** `1.5 MB`
- **Yeni sürüm (`.next/static`):** `1.6 MB` (+~100 KB)
- **Eklenen npm bağımlılığı:** `0` (sıfır yeni bağımlılık; tüm simülatörler ve SVG kavram ağı saf React + SVG + CSS ile yazıldı).

## 3. Ortam Sınırlaması Nedeniyle Çalıştırılamayan Kontroller (Açık Bildirim)
Aşağıdaki testler sandbox ortam kısıtlamaları nedeniyle çalıştırılamamıştır ve **gerçekleştirilmiş gibi raporlanmamaktadır**:
1. **Playwright E2E, Mobil (`390×844`) / Tablet / Masaüstü Ekran Görüntüsü ve Tarayıcı Konsol Testleri:** Projede `playwright` bağımlılığı kurulu değildir; sistemdeki `/usr/bin/chromium` ikilisi ise konteyner zygote kısıtlaması (`Failed to send GetTerminationStatus message to zygote`) nedeniyle headless ekran görüntüsü alamamıştır. Yerel geliştirici ortamında `npm i -D playwright` sonrası `npm run test:browser`, `npm run test:exam` ve `npm run test:offline` çalıştırılmalıdır.
2. **Çevrimdışı Service Worker Canlı Tarayıcı Testi:** `public/sw.js` ve mevcut çevrimdışı mekanizma korunmuştur; ancak canlı tarayıcı simülasyonu yerel ortamda `npm run test:offline` ile doğrulanmalıdır.
3. **Vercel Önizleme Dağıtımı (Preview Deploy):** Sandbox ortamında Vercel/GitHub kimlik doğrulaması bulunmadığından uzak dağıtım yapılmamıştır. Geliştirmeler yerel `feat/visual-interactive-learning` Git dalında commit edilmiş ve tam kaynak ZIP paketi teslim edilmiştir.
