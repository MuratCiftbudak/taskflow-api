# Test Planı

## Otomatik senaryolar

Postman/Newman koleksiyonu her istek için HTTP durumu ve kritik yanıt alanlarını doğrular:

1. Sağlık kontrolünün başarılı dönmesi.
2. Geçerli görev oluşturma, UUID ve varsayılan değerlerin doğrulanması.
3. Listeleme ve sayfalama metadata’sı.
4. Kimlikle görev detayına erişim.
5. Kısmi güncelleme ve `updatedAt` alanı.
6. Durum/öncelik filtreleme, metin arama ve atanan kişiye göre filtreleme.
7. Sayfalama ve sıralama parametrelerinin kabulü.
8. Boş başlık ve geçersiz önceliğin `400` ile reddedilmesi.
9. Tamamlanan, bekleyen ve genel raporların yanıt biçimi.
10. Görev silme ve silinen görevin `404` vermesi.
11. Bilinmeyen route için `404`.

Otomatik entegrasyon testi `npm test` ile çalışır. Postman koleksiyonunu masaüstü uygulamasında çalıştırabilir veya isteğe bağlı Newman kurulumu ile `newman run postman/Taskflow-API.postman_collection.json -e postman/local.postman_environment.json` komutunu kullanabilirsiniz.

## Manuel teslim kanıtı

Postman koleksiyon çalıştırma özeti ve API akışını gösteren üç ekran görüntüsü `docs/evidence/` klasöründedir. `NEWMAN_RUN.md` ve `newman-run.json`, koleksiyonun 13 isteğinin ve 19 kontrolünün sıfır hatayla tamamlandığını kaydeder.
