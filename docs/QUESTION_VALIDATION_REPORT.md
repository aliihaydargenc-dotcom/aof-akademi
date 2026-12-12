# Soru Doğrulama Raporu (v2.2)

## 1. Yeni 600 Final Sorusu (`src/data/final-questions-2026.json`)

- **Toplam:** 600 özgün 5 seçenekli soru (`5 ders × 4 ünite [5–8] × 30 soru`).
- **Zorluk Dağılımı:**
  - `temel`: **187** (%31.2)
  - `orta`: **261** (%43.5)
  - `ileri`: **152** (%25.3)
- **Doğrulama Yöntemleri:**
  - **Python (`python_120.json`):** Kod çıktısı ve hata tespiti soruları Python 3.11.2 ile çalıştırılarak çıktı/hata sınıfı doğrulandı.
  - **Matematik (`math_120.json`):** Türev, integral, matris, özdeğer, gradyan ve olasılık hesaplamaları SymPy 1.13.3 ile doğrulandı.
  - **Algoritmalar & Veri Yapıları:** Karmaşıklık, BST, graf BFS/DFS ve arama adımları Python 3 doğrulama fonksiyonlarıyla kontrol edildi.
  - **Yapay Zekâya Giriş:** Her soruda `sourceId` (44 kaynaklı `SOURCE_REGISTRY.json`), `objective`, `hint`, `explanation` ve 5 elemanlı `wrongReasons` eksiksiz dolduruldu.
- **Bağımsız Doğrulama Scripti:** `python3 scripts/verify-final-bank.py` → **600/600 PASS**.

## 2. 25 Final Deneme Simülasyonu (`src/data/final-exams.ts`)

- **Kapsam:** 5 ders × 5 deneme = **25 final denemesi** (`500 soru slotu`).
- **Sınav Formatı:** Her deneme tam **20 soru**, **30 dakika**, **-0.25 net ceza** ve **0 etkileşimli egzersiz** (yalnızca 5 şıklı çoktan seçmeli).
- **Tekillik:** Her dersin 5 denemesi arasında **100/100 benzersiz soru** (tüm 25 denemede **500/500 benzersiz**; çakışma yok).
- **Ünite Kapsamı:** Tüm denemelerde Ünite 1–8'in tamamı kapsanır (`Final Denemesi 2` geçici kapsam etiketiyle %80 Ünite 5–8 ağırlıklıdır).
- **Zorluk Dengesi:** Her denemede tam **6 `temel` / 9 `orta` / 5 `ileri`**.
- **Şık Karıştırma:** Deterministik tohum (`hashString(presetId + q.id)`) ile `opts`, `correct`, `wrongReasons` ve `originalOptions` kilitli biçimde güncellenir.
