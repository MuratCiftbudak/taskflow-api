# Kullanım Kılavuzu

## 1. Sunucuyu başlat

Proje dizininde `npm install` ve `npm start` komutlarını çalıştır. `GET http://localhost:3000/health` yanıtında `status: ok` görünmelidir.

## 2. Görev oluştur

`POST http://localhost:3000/api/v1/tasks` isteğini JSON gövdesiyle gönder:

```json
{ "title": "Login endpointini geliştir", "description": "Temel auth akışı", "priority": "high", "assignee": "Ayşe", "project": "Portal" }
```

Yanıttaki `data.id` değerini sonraki isteklerde kullan. Oluşturma sırasında verilmeyen `status` `pending`, `priority` `medium` varsayılanını alır.

## 3. Listele, ara ve filtrele

Tüm görevleri `GET /api/v1/tasks` ile getir. Örnek: `GET /api/v1/tasks?status=pending&priority=high&keyword=login&page=1&limit=5&sort=createdAt&order=desc`. Atanan kişiye göre `assignee=ayse` eklenebilir.

## 4. Detay, güncelleme ve silme

`GET /api/v1/tasks/{id}` ile detay getir. `PATCH /api/v1/tasks/{id}` ile örneğin `{ "status": "in_progress" }` gönder. `DELETE /api/v1/tasks/{id}` başarılı olduğunda `204` döndürür.

## 5. Raporları al

`/api/v1/reports/completed`, `/api/v1/reports/pending` ve `/api/v1/reports/summary` yollarını çağır. Bekleyen raporu yalnız `pending` durumunu sayar; `in_progress` işleri içermez.

## Postman

`postman` klasöründeki koleksiyonu ve `local.postman_environment.json` dosyasını içe aktar. `Taskflow Local` ortamını seç, sunucuyu başlat ve koleksiyonu sırayla çalıştır. Koleksiyon görev kimliğini otomatik saklar. Komut satırı alternatifi olarak Newman kurup koleksiyonu çalıştırabilirsin.
