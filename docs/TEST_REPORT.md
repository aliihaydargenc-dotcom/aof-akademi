# Test Raporu (v2.2)

- **Tarih:** 10 Aralık 2026
- **Çalışma Ortamı:** Node.js `v22.24.0`, Python `3.11.2`, SymPy `1.13.3`

## 1. Yürütülen Test ve Doğrulamalar

| Komut | Kapsam | Sonuç | Not |
| :--- | :--- | :--- | :--- |
| `npm run typecheck` | Tüm TypeScript kaynak ve test dosyaları | **GEÇTİ (0 hata)** | `src/Academy.tsx` içindeki 3 TS hatası giderildi. |
| `npm test` | `tests/*.test.js` (37 birim testi) | **GEÇTİ (37/37)** | `tests/final-presets.test.js` ile 25 final denemesi (500 slot, 100/ders tekillik, 6/9/5 zorluk, şık+`wrongReasons` kilidi, yedekleme) doğrulandı. |
| `npm run audit:content` | 5 ders × 429 soru = **2.145 soru** + 800 açıklama anahtarı | **GEÇTİ (0 hata)** | Tüm ID, şık tekilliği, modül ve egzersiz kontrolleri geçti. |
| `python3 scripts/verify-final-bank.py` | 1.200 baseline + 600 yeni final sorusu | **GEÇTİ** | 187 `temel`, 261 `orta`, 152 `ileri`; sızıntı yok, 44 kaynak ID doğrulaması geçti. |
| `python3 scripts/check-python.py` | 54 Python konu örneği | **GEÇTİ (54/54)** | Tüm örnekler Python 3.11.2'de hatasız çalıştı. |
| `npm run build` | Next.js 16.5.1 (Turbopack) üretim derlemesi | **GEÇTİ (9/9 sayfa)** | `/working_dir` disk kotası nedeniyle `/tmp/aof_build` içinde tam kopya ile doğrulandı. |

## 2. Çalıştırılamayan Testler (Dürüst Bildirim)

- `npm run test:browser` (`tests/browser.cjs`): **ÇALIŞTIRILAMADI** (`Cannot find module 'playwright'`).
- `npm run test:exam` (`tests/exam-browser.cjs`): **ÇALIŞTIRILAMADI** (`Cannot find module 'playwright'`).
- `npm run test:offline` (`tests/offline-browser.cjs`): **ÇALIŞTIRILAMADI** (`Cannot find module 'playwright'`).
