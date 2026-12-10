# Pedagojik Doğrulama Raporu (`PEDAGOGICAL_VALIDATION.md`)

## 1. Öğrenme Akışı (Öğretmen Yaklaşımı)
Her konu modülünde (`LessonReader.tsx`) başlangıç seviyesindeki bir öğrencinin ön bilgi varsayımı olmadan ilerleyebileceği tutarlı bir yapı uygulanmıştır:
1. **Büyük Resim & Günlük Hayat:** Kısa kavramsal özet + güncel örnek + günlük hayat bağlantısı.
2. **Etkileşimli Görsel Keşif:** Öğrenci parametreleri (`n`, $\eta$, eşik, dilimleme indeksleri, `push/pop`, `p/q`) değiştirerek kavramın çalışma mantığını doğrudan gözlemler.
3. **Derinleşme & Adım Adım Simülasyon:** `StudyVisual` ve `ConceptVisual` bileşenleri artık çözümlü örnek sayfasında gizli kalmayıp doğrudan konu anlatımının 2. adımına entegre edilmiştir.
4. **Çözümlü Örnek & Sınavda Dikkat:** Adım 3'te çözümlü kod/örnek, 3 adımlı uygulama rehberi ve sınavda sık yapılan hata notu bir arada sunulur.
5. **Teşhis Edici Geri Bildirim:** Hem `LessonReader` mini kontrolünde hem de soru çözme ekranlarında yanlış cevap seçildiğinde yalnızca doğru şık gösterilmez; öğrencinin seçtiği seçeneğin neden yanlış olduğu (`wrongReasons`) doğrudan görünür hâle getirilir ve ilgili konunun görsel anlatımına tek tıkla geçiş sağlanır.

## 2. Müfredat Uyumu ve Bağımsız Doğrulama
- **Python ile Programlama (59 modül):** `buildPythonLoopTrace` simülatörünün `while` ve `for` döngü toplamları ($n=2..6$) birim testlerle doğrulanmıştır; mevcut 54 Python örneği gerçek `Python 3.11.2` ortamında `scripts/check-python.py` ile 0 hatayla çalıştırılmıştır.
- **Yapay Zekâ için Matematik (40 modül):** Riemann toplamının ($f(x)=x^2, [0,2]$) $n$ arttıkça gerçek integral değerine ($8/3 \approx 2.6667$) yakınsadığı ($n=24$ için hata $< 0.005$) ve gradyan inişinde kaybın ($L(w)=w^2$) tekdüze azaldığı bağımsız birim testlerle doğrulanmıştır.
- **Algoritmalar & Veri Yapıları (40 + 41 modül):** Bubble, Selection, Insertion, Merge ve Quick Sort simülasyonlarının tamamının girdi dizisini eksiksiz sıraladığı ve karşılaştırma/takas sayaçlarını doğru ürettiği test edilmiştir.
- **Yapay Zekâya Giriş (40 modül):** Confusion Matrix üzerinden hesaplanan Accuracy, Precision, Recall ve F1 formülleri bağımsız olarak doğrulanmıştır.
- **Dürüst Hazırlık Göstergesi:** `finalReadiness` fonksiyonu en az 15 benzersiz soru ve 5 farklı konu yanıtlanmadan kesin hazırlık puanı üretmez (`status: 'insufficient'`, `score: null`).
