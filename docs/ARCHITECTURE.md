# Mimari

Ders JSON'larındaki kimlikler ve yanıt indisleri korunur. Ders ve modül birlikte kavram anahtarını, ders ve soru numarası ise benzersiz soru anahtarını oluşturur. İçerik sürümü 1'dir.

Öğrenci kayıtları yerel IndexedDB içindeki ders kayıtlarına ayrılır. İlk açılışta `aof-akademi-v1` ve ders ekli eski anahtarlar okunur ve sürüm 2 zarfına tek işlemde alınır. Eski kaynak anahtarları saklanır. Bilinmeyen ilk deneme ve süre değerleri uydurulmaz. Bozuk kayıt görüldüğünde yeni yazmalar durur ve ekranda uyarı gösterilir. Aynı olay kimliği iki kez yazılmaz. Sekmelerdeki eşzamanlı yanıt olayları birleştirilir. Son yanıt, yer imi ve ayarlarda son yazma geçerlidir.

Ders, ekran, ünite ve sayfa URL sorgusunda yer alır. Tarayıcı ileri ve geri hareketi `popstate` ile uygulanır. Ders içi okuma ve soru ekranı sayfayı yenileyince korunur.
