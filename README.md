# AÖF Akademi — Program 2216 Çalışma Platformu (v2.3 kalite revizyonu)

Anadolu Üniversitesi AÖF **Yapay Zekâ Destekli Kodlama** (Program 2216, 2026–2027) 1. yarıyıl 5 dersi (`YZE105U`, `BİL113U`, `BİL207U`, `YZE103U`, `YZE101U`) için Next.js 16 + React 19 + TypeScript tabanlı etkileşimli çalışma ve final deneme platformu.

## v2.3 kalite revizyonu

- Soru bankası, tekrar, Duo ve mini kontrol şıkları kayıt indekslerini değiştirmeden karıştırılır.
- Tam akademik doğrulama ve tarayıcı testleri tamamlanmadı. Sonuçlar için `docs/V23_QUALITY_REPORT.md`.

## v2.2 Üzerinden Korunanlar

- **2.145 Soruluk Birleşik Havuz:** Her ders için 429 soru (`240` temel banka + `40` etkileşimli egzersiz + `24` sınav benzeri + `5` `fin-*` + `120` yeni Ünite 5–8 final sorusu).
- **25 Final Denemesi (5 Ders × 5 Deneme):** Her biri 20 soruluk, 30 dakikalık, `-0.25` net cezalı, yalnızca 5 şıklı çoktan seçmeli; ders başına **100/100 benzersiz soru**, **6 `temel` / 9 `orta` / 5 `ileri`** zorluk dengesi ve deterministik şık + `wrongReasons` karıştırması.
- **44 Doğrulanmış Kaynak:** `docs/SOURCE_REGISTRY.json` ve `src/data/source-registry.ts` içinde HTTP 200 ile doğrulanmış resmi Anadolu Üniversitesi ve akademik referanslar.
- **Tam Çevrimdışı / Yedekleme Desteği:** Tüm yeni sorular `courses.ts` içinde `units[i].bank` havuzuna entegre edilerek yanlışlar, yıldızlananlar, aralıklı tekrar, ustalık ve JSON yedekleme/geri yükleme ile uyumlu hale getirildi.

## Kurulum ve Doğrulama

```bash
npm ci
npm run typecheck
npm test
npm run audit:content
python3 scripts/verify-final-bank.py
npm run build
```

Detaylı raporlar için `docs/` dizinine bakabilirsiniz.
