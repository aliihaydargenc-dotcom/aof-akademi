# Görsel Öğrenme Mimarisi (`VISUAL_LEARNING_ARCHITECTURE.md`)

## 1. Tasarım İlkeleri ve Kısıtlar
- **Tasarım kimliğini koruma:** Tüm yeni görsel bileşenler mevcut CSS tema değişkenlerini (`--paper`, `--surface`, `--ink`, `--muted`, `--line`, `--accent`, `--wash`, `--good`, `--bad`, `--code`) kullanır; açık/koyu tema ve ders bazlı vurgu renkleri otomatik devralınır.
- **Sıfır yeni harici bağımlılık:** Harici PNG, ücretli API veya yeni grafik/animasyon paketi eklenmemiştir. Tüm görseller React + SVG + CSS + mevcut `framer-motion` ile çevrimdışı (PWA/Service Worker uyumlu) çalışır.
- **Erişilebilirlik ve performans:** `prefers-reduced-motion` desteği, klavye ile odaklanabilir SVG kavram düğümleri (`role="button"`, `tabIndex={0}`), `aria-live="polite"` adım açıklamaları ve `390×844` mobil düzen uyumu sağlanmıştır.

## 2. Bileşen Mimarisi
- **`src/visuals/SimControls.tsx`:** Tüm adım adım simülatörler için ortak oynatma çubuğu (`Başlat / Duraklat`, `‹ Önceki`, `Sonraki ›`, `Sıfırla`, `0.75× / 1× / 1.5×` hız seçimi).
- **`src/visuals/PythonVisuals.tsx`:** `PythonLoopVisual` (`while` ve `for` satır vurgulu, koşul değerlendirmeli, önceki→sonraki değişken takipli, birikimli toplam çubuklu yürütücü), `PythonIoFlowVisual`, `PythonDataVisual` (liste dilimleme, sözlük `.get()`, küme Venn), `PythonCopyVisual` (sığ/derin kopya bellek referansları), `PythonCallStackVisual`, `PythonFlowVisual` (`try/except/else/finally`), `PythonOopVisual`.
- **`src/visuals/MathVisuals.tsx`:** `MathFunctionVisual` (doğrusal, üstel/logaritma, bileşke), `MathLogicVisual` (etkileşimli doğruluk tablosu), `MathVectorVisual` (2B vektörler, iç çarpım, Öklid uzaklığı), `MathGradientVisual` ($\eta$ kaydırıcılı gradyan inişi), `MathIntegralVisual` ($n$ kaydırıcılı Riemann toplamı), `MathProbabilityVisual` (koşullu olasılık).
- **`src/visuals/AlgoStructVisuals.tsx`:** `AlgoSortVisual` (Bubble, Selection, Insertion, Merge, Quick + karşılaştırma/takas sayaçları), `AlgoSearchVisual` (doğrusal vs ikili arama), `AlgoBigOVisual` ($n$ kaydırıcılı büyüme karşılaştırması), `AlgoFlowchartVisual`, `StructLinearVisual` (etkileşimli Stack, Queue, Linked List), `StructHashVisual` (mod 7 çakışma zincirleme).
- **`src/visuals/AiVisuals.tsx`:** `AiDikwVisual`, `AiPipelineVisual`, `AiLearningVisual` (sınıflandırma/regresyon/kümeleme/karar ağacı), `AiNeuralNetVisual` (ileri yayılım), `AiMetricsVisual` (karar eşiği kaydırıcılı hata matrisi + Accuracy/Precision/Recall/F1), `AiFitVisual` (Underfitting/İdeal/Overfitting).
- **`src/GuideVisuals.tsx`:** 25 etkileşimli görsel türünü tek merkezden yönlendirir; metin kartı tabanlı `FlowGrid` bloklarının tamamı etkileşimli SVG/simülatör bileşenleriyle değiştirilmiştir.
- **`src/LessonReader.tsx`:** 3 aşamalı öğretmen akışına doğrudan `GuideVisual` (Adım 1), `StudyVisual` & `ConceptVisual` (Adım 2), çözümlü örnek + 3 adımlı rehber + sınav notu (Adım 3) ve yanlış şık mantık hatası açıklamalı Mini Kontrol entegre edilmiştir.
- **`src/ConceptMap.tsx`:** Merkez odak düğümü, yönlü oklar, dersler arası bağlantılar, durum renk kodlaması (`Öğrenildi`, `Çalışılıyor`, `Tekrar gerekli`, `Başlanmadı`), yakınlaştırma ve erişilebilir liste görünümü alternatifi içeren gerçek etkileşimli SVG kavram ağı.
- **`src/readiness.ts`, `src/Analysis.tsx`, `src/Review.tsx`:** Gerçek öğrenci verisine (`events`, `examHistory`) dayalı zayıf konu tespiti, tekrarlanan yanlış analizi, görsel tekrar önerileri, zayıf konulardan mini deneme başlatma ve yetersiz veride kesin skor üretmeyen dürüst final hazırlık göstergesi.

## 3. Korunan Mevcut Sistemler
- Tüm öğrenci kayıtları (`localStorage` anahtarları, yedekleme/geri yükleme şeması), 2.145 soruluk soru bankası, 25 final denemesi, XP/seri sistemi, vize/final ayrımı, URL yapısı ve PWA/Service Worker yapılandırması korunmuştur.
