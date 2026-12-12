# Kalan Eksikler ve Açık Noktalar (`REMAINING_GAPS.md`)

1. **e-Kampüs Giriş Korumalı PDF'ler ve Resmî Ünite Ağırlıkları:**
   - Anadolu Üniversitesi e-Kampüs tam metin ders kitapları ve dönem sonu resmi ünite soru ağırlık tabloları öğrenci oturumu gerektirdiği için erişilememiştir.
   - `YZE101U`, `YZE103U` ve `YZE105U` derslerinin ABP (`abp.anadolu.edu.tr`) haftalık konu tabloları resmi sitede henüz boş bırakılmıştır.
   - Bu nedenle final denemelerindeki ünite dağılımları geçici kapsam olarak etiketlenmiştir; resmi PDF erişimi sağlandığında ağırlıklar güncellenebilir.
2. **Playwright Tarayıcı ve Çevrimdışı E2E Testleri:**
   - Ortamda `/usr/bin/chromium` bulunmasına karşın projede `playwright` npm paketi kurulu olmadığı için `test:browser`, `test:exam` ve `test:offline` senaryoları çalıştırılamamıştır. Gerçek tarayıcıda masaüstü/mobil (`390×844`) ve Service Worker çevrimdışı testleri yerel geliştirici ortamında `npm i -D playwright` sonrası çalıştırılmalıdır.
3. **REA MCP Sunucu Bağlantısı:**
   - Cloud/web sandbox ortamında `gemini_cli` MCP sunucu kaydı olmadığından `rea-agents` yalnızca CLI (`doctor`, `analyze-javascript-application`) üzerinden çalıştırılmıştır.
