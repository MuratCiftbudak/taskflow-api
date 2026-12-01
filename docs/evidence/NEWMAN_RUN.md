# API Test Çalıştırma Kanıtı

- Tarih: 1 Aralık 2026
- Araç: Newman 6.2.1
- Koleksiyon: `postman/Taskflow-API.postman_collection.json`
- Sonuç: 13/13 istek başarılı, 19/19 assertion başarılı, 0 hata

Akış; sağlık kontrolü, görev oluşturma/listeleme/detay/güncelleme/silme, filtreleme, arama, sayfalama, validation ve rapor endpoint'lerini kapsadı. Test koleksiyonu kendi oluşturduğu görev kaydını sildi; mevcut kullanıcı verisi korunmuştur.

Ayrıntılı, makine tarafından okunabilir Newman çıktısı `newman-run.json` dosyasındadır. Newman raporu Postman masaüstü arayüzünün ekran görüntüsü değildir.
