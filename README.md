# AÖF Akademi

Açıköğretim öğrencileri için özgün Türkçe ders anlatımı, uygulama ve sınav hazırlığı. Beş ders, 40 ünite, 220 alt konu ve 1.480 soru. Genel soru bankasında 1.400, Sınav benzeri sorular alanında 80 özgün soru bulunur. Her derste en az dört interaktif laboratuvar bulunur.

Konu anlatımı ve denemelerin yanında kişisel tekrar, çalışma analizi, bilgi kartları ve kavram haritası bulunur. Öğrenci kayıtları tarayıcıda tutulur. Üretim sürümünde seçilen dersler çevrimdışı indirilebilir ve öğrenci kayıtları JSON dosyasıyla cihazlar arasında taşınabilir.

## Geliştirme

Node.js 22 gerekir.

```sh
npm ci
npm run dev
npm test
npm run typecheck
npm run audit:content
python3 scripts/check-python.py
npm run build
npm start
```

Üretim sunucusu açıkken Playwright ile `npm run test:browser`, `npm run test:exam` ve `npm run test:offline` çalıştırılır. Tarayıcı test aracını uygulamanın dışında sağlayabilirsin. `PLAYWRIGHT_MODULE` ve `CHROMIUM_BIN` değişkenleri mevcut bir kurulumun yolunu alır. `AOF_URL` varsayılanı `http://127.0.0.1:3000` değeridir.

Matematik 5–8. ünite anlatımları resmî kitap kapsamı incelenerek güncellendi. Her dersin Sınav benzeri sorular alanı, ara sınav soru biçimleriyle sekiz üniteyi çalıştırır. Çıkmış sorulara eKampüs bağlantısından veya cihazındaki PDF’yi açarak ulaşabilirsin. Deneme profilleri kişisel alıştırma ayarlarıdır. Serbest Python çalıştırma güvenli izolasyon sağlanana kadar kapalı. Çalışma analizi, soru türüne göre ipucusuz ilk girişimleri ve hâkimiyet durumunu gösterir.

[Öğrenci rehberi](docs/USER_GUIDE.md) · [Mimari](docs/ARCHITECTURE.md) · [Faz raporu](docs/PHASE_REPORT.md) · [Test raporu](docs/TEST_REPORT.md) · [İçerik denetimi ve resmî kaynaklar](docs/CONTENT_AUDIT.md)

Firefox veya WebKit için kurulu Playwright motorunu `AOF_BROWSER=firefox` ya da `AOF_BROWSER=webkit` ile seç. Bu ayar `test:browser`, `test:exam` ve `test:offline` komutlarında geçerlidir.
