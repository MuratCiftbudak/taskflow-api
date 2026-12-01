# Taskflow — Proje Tanıtımı

## Amaç

Taskflow, bir yazılım ekibinin görevlerini tek bir REST API üzerinden yönetebilmesi için geliştirilmiş backend bitirme projesidir. Proje; Node.js, Express, routing, middleware, CRUD, JSON veri yönetimi ve API tasarımı konularını çalışan bir örnek içinde bir araya getirir.

## Senaryo ve kapsam

Bir yazılım şirketi ekip içindeki işleri oluşturmak, sorumlulara atamak, durum ve önceliklerini takip etmek ister. API; görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme işlemlerini sunar. Her görev başlık, açıklama, durum, öncelik, atanan kişi, proje ve oluşturulma/güncellenme zamanlarını taşır. Durumlar `pending`, `in_progress`, `completed`; öncelikler `low`, `medium`, `high` olarak sınırlandırılır.

Temel CRUD kapsamına ek olarak liste endpoint’i durum ve önceliğe göre filtreleme, başlık/açıklama araması, atanan kişiye göre arama, sıralama ve sayfalama sağlar. Rapor endpoint’leri tamamlanan ve bekleyen (`pending`) görev sayısını ve genel durum/öncelik dağılımını sunar.

## Mimari ve veri yönetimi

Uygulama Express tabanlıdır. Route katmanı endpoint’leri tanımlar; controller HTTP akışını yönetir; service katmanı iş kuralları ve veri kalıcılığını yürütür. Logger middleware istek metodu, yolu, zaman damgası, HTTP durum kodu ve süreyi kaydeder. Validation middleware oluşturma ve kısmi güncelleme verilerini doğrular. Merkezi hata yöneticisi tutarlı JSON hata yanıtları üretir.

Görevler `data/tasks.json` dosyasında saklanır. Yazma işlemi geçici dosyaya yapılıp atomik rename ile tamamlanır. Böylece süreç yeniden başlatıldığında görevler korunur. Bu depolama yaklaşımı eğitim ve tek süreçli yerel kullanım içindir.

## Çalıştırma ve teslim

Node.js 20+ ve npm gerekir. `npm install` sonrasında `npm start` sunucuyu başlatır. `npm test` otomatik entegrasyon testlerini, `npm run test:api` Newman ile Postman koleksiyonu testlerini çalıştırır. API ayrıntıları `API.md`, adım adım çağrı örnekleri `USAGE.md`, test senaryoları `TEST_PLAN.md` içindedir.

## Geliştirme hedefleri

Proje; REST ilkelerini ve HTTP durum kodlarını doğru kullanmayı, modüler backend yapısı kurmayı, doğrulama ve loglama middleware’i yazmayı, filtreleme ve raporlama servisleri tasarlamayı ve çalışan API’yi dokümante edip test etmeyi gösterir.
