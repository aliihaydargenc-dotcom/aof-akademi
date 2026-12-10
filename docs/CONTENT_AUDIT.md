# İçerik Denetim Raporu (v2.2)

- **Denetim Komutu:** `npm run audit:content` (`tsx scripts/content-audit.ts`) + `python3 scripts/verify-final-bank.py`
- **Sonuç:** **0 HATA**

## 1. Birleşik Havuz Denetim Özeti

| Ders | Ünite | Modül | Banka (`unit.bank`) | Sınav Benzeri (`examPractice`) | Toplam Benzersiz ID | Etkileşimli Egzersiz |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Python ile Programlama | 8 | 59 | 405 | 24 | **429** | 40 |
| Algoritmalar | 8 | 40 | 405 | 24 | **429** | 40 |
| Veri Yapıları | 8 | 41 | 405 | 24 | **429** | 40 |
| Yapay Zekâ için Matematik | 8 | 40 | 405 | 24 | **429** | 40 |
| Yapay Zekâya Giriş | 8 | 40 | 405 | 24 | **429** | 40 |
| **Toplam** | **40** | **220** | **2.025** | **120** | **2.145** | **200** |

## 2. Yapılan Kontroller

- Tüm 2.145 soruda benzersiz `id` ve benzersiz normalize edilmiş soru kökü (`prompts`) doğrulandı.
- Tüm çoktan seçmeli sorularda tam 5 seçenek (`opts.length === 5`) ve Türkçe normalize edildiğinde 5 benzersiz seçenek bulunduğu doğrulandı (`fin26-py-7-17`, `fin26-py-7-18` ve `fin26-math-8-08` üzerindeki normalizasyon çakışmaları giderildi).
- Tüm `module` değerlerinin ilgili ünitede tanımlı bir modüle ait olduğu doğrulandı.
- 800 `explanationKeys` eşleşmesi hatasız geçti.
- `scripts/check-python.py` ile 54 Python konu örneği çalıştırıldı.
- Aktif deneme sırasında (`isExam && !exam?.finished`) `reveal` kapalı olduğu için cevap, ipucu ve `wrongReasons` sızıntısı olmadığı doğrulandı.
