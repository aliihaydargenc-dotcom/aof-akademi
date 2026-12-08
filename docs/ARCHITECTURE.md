# Mimari

Ders JSON'larındaki kimlikler ve yanıt indisleri korunur. Ders ve modül birlikte kavram anahtarını, ders ve soru numarası ise benzersiz soru anahtarını oluşturur. İçerik sürümü 2’dir.

Öğrenci kayıtları yerel IndexedDB içindeki ders kayıtlarına ayrılır. İlk açılışta `aof-akademi-v1` ve ders ekli eski anahtarlar okunur ve sürüm 2 zarfına tek işlemde alınır. Eski kaynak anahtarları saklanır. Bilinmeyen ilk deneme ve süre değerleri uydurulmaz. Bozuk kayıt görüldüğünde yeni yazmalar durur ve ekranda uyarı gösterilir. Aynı olay kimliği iki kez yazılmaz. Sekmelerdeki eşzamanlı yanıt olayları birleştirilir. Son yanıt, yer imi ve ayarlarda son yazma geçerlidir.

Ders, ekran, ünite ve sayfa URL sorgusunda yer alır. Tarayıcı ileri ve geri hareketi `popstate` ile uygulanır. Ders içi okuma ve soru ekranı sayfayı yenileyince korunur.

Ders verileri üretimde `/content/[course]` üzerinden ayrı JSON kaynakları olarak sunulur. Ana istemci yalnız seçilen dersi ister. Kavram haritası dersler arası görünüm gerektiğinde diğer dersleri yükler. Laboratuvar, kavram haritası, ayarlar ve kişisel çalışma modülleri kullanım sırasında yüklenir.

Deneme tohumu, kapsamı, şık sırası, cevap anahtarı, sürümü ve zaman bilgisi öğrenci kaydında saklanır. Yeni denemelerin soru anlık görüntüsü içerik değişikliklerinden bağımsız puanlama sağlar. Dönüştürme katmanı eski denemelerde mevcut cevap indislerini korur. Zaman aşımı duvar saati son tarihinden hesaplanır.

Tekrar zamanlaması zaman diliminden bağımsız UTC günlerinde çalışır. Öğrenildi işareti varsayılan olarak en az 3 farklı doğru ilk yanıt, 2 oturum ve %75 ipucusuz ilk girişim başarısı gerektirir. Bu ölçüt çalışma önerisi için ürün kuralıdır. Yanlış veya ipuçlu yanıt bir gün sonraya planlanır, geciken tekrarlar görünür kalır.

Servis çalışanı kaynak sürümüyle adlandırılmış önbelleklerde uygulama kabuğunu ve seçilen ders dosyalarını saklar. Üretilen sürüm kaynak ve kilit dosyasının karmasından türetilir. Yeni sürüm, kullanıcı eylemiyle etkinleşir. Mevcut öğrenci verisi önbelleklerden ayrıdır. Yedeğin yalnız izinli dersleri ve geçerli veri biçimleri atomik işlemle yazılır. Birleştirme, olay kimliklerini ve sıfırlama zamanını dikkate alır. Ayrı aktif deneme kopyaları kullanıcıya gösterilir. Herhangi bir uzak öğrenci verisi servisi bağlanmadı.

Soru türü hâkimiyeti, seçili dersin yanıt olaylarından hesaplanır. Olayda tür varsa o değer, eski türsüz olaylarda soru bankasındaki biçim kullanılır. İlk yanıttan önce ipucunu veya çözümü açmak destekli girişim olarak kaydedilir. Aynı soru için eşzamanlı ilk girişim kayıtları ölçümde bir kez sayılır. Öğrenildi düzeyi en az üç farklı soruda, iki oturumda ipucusuz doğru ilk yanıt ve en az %75 ipucusuz ilk girişim başarısı gerektirir. Tekrar durumunda son yanıt ve tekrar tarihi dikkate alınır. İlk girişim bilgisi belirsiz eski kayıtlar başarı yüzdesi için kanıt oluşturmaz. Ölçüm yeni bir kayıt şeması gerektirmez.

Serbest Python yürütme kapalıdır. Laboratuvarlar kod metnini değerlendirmek yerine önceden tanımlanmış işlemlere doğrulanmış parametreler gönderir. Üretim dağıtımında rastgele Python kodu alıp çalıştıran bir uç nokta veya istemci yürütücüsü yoktur.

Tamamlanmış eski son deneme, kararlı bir kayıt kimliğiyle deneme geçmişine alınır. Soru sırası ve cevap indisleri korunur. Başlangıç tarihi bilinmeyen denemeler arayüzde “Önceki deneme” olarak görünür.

Sınav benzeri özgün soruların kimlikleri ders içinde `sinav-ornek-` ile başlar. Sorular ders JSON’u ile sunulur. Ayrı ekranda tümü veya tek ünite seçilebilir. Yanıtlar normal öğrenci olayları olarak kaydedilir. Seçilmiş sınav PDF’si tarayıcı nesne adresiyle açılır ve sunucuya yüklenmez.
