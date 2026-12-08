# Faz ve kabul matrisi

| Faz | Durum | Teslimat ve kanıt | Açık kapsam |
|---|---|---|---|
| 1 · Veri ve analiz | Kısmi kabul | IndexedDB geçişi, eski anahtarların korunması, olay kayıtları, analiz, tarayıcı geçmişi, içerik ve Python örnek denetimi. `tests/progress.test.js`, `tests/browser.cjs`, [içerik raporu](CONTENT_AUDIT.md). | Eski 1.200 sorunun tamamına bağımsız alan ve resmî kaynak doğrulaması uygulanmadı. |
| 2 · Laboratuvar | Sınırlandırılmış kapsam doğrulandı | Beş derste 23 etkileşimli laboratuvar, gerçek hesaplama ve adım sonuçları. `tests/labs.test.js`, tarayıcı laboratuvar testi. | Serbest Python için doğrulanmış izolasyon olmadığı için kullanıcı kodu ve serbest kod görevi kapalı. |
| 3 · Kişisel çalışma | Çalışır, kısmi kabul | Kural tabanlı seçim, ünite filtresi, 220 kart, tekrar aralıkları ve yanlış yanıtta örneğe geçiş. `tests/review.test.js`. | Hâkimiyet kuralı ilk girişim, ipucu, toplam kapsama ve oturum sayısını kullanır. Tür bazında bağımsız hâkimiyet ölçümü ve kişiye göre kalibrasyon yok. |
| 4 · Soru ve sınav | Çalışır, kısmi kabul | 200 ek soru, yedi yeni format, yapılandırılmış deneme, sabit şık eşleme, zaman, geçmiş ve palet. `tests/exams.test.js`, tarayıcı deneme testi. | Güvenli kod görevi kapalı. Resmî AÖF süre ve puan kuralları doğrulanmadı. |
| 5 · Kavram haritası | Temel akış doğrulandı | 220 düğüm, gerekçeli dersler arası bağlantılar, filtreler, komşu görünümü ve liste. `tests/concepts.test.js`. | Harita çalışma durumunu gösterir. Ön koşullar gerektiğinde ayrı örnek olarak önerilir ve ana soru sıralamasını kilitlemez. |
| 6 · Çevrimdışı ve aktarım | Temel akış doğrulandı | Sürümlü PWA, seçili ders ve laboratuvar indirme, yedek önizleme, birleştirme, geri alma. `tests/backup.test.js`, `tests/offline-browser.cjs`. | Otomatik uzak eşitleme yapılandırılmadı. İnternet kesintisi Chromium bağlamında sınandı. |

Velilere, öğrencilere veya harici veri depolarına otomatik veri aktarımı eklenmedi. Kod `codex/akademi-learning-platform` dalındadır.
