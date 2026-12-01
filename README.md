# Taskflow API

Node.js ve Express ile hazırlanmış görev ve proje yönetimi REST API’si. Görevler yerel JSON dosyasında saklanır; uygulama yeniden başlatıldığında veriler korunur.

## Gereksinimler

- Node.js 20 veya üzeri
- npm

## Kurulum ve çalıştırma

```bash
npm install
cp .env.example .env
npm start
```

Geliştirme modunda otomatik yeniden başlatma için `npm run dev` kullanın. Varsayılan adres `http://localhost:3000` açılışta API bilgilerini verir; sağlık kontrolü `GET /health` şeklindedir. Port `PORT` ortam değişkeniyle değiştirilebilir. İstek loglarını dosyaya da yazmak için `LOG_TO_FILE=true` ayarlayın. JSON veri dosyasının yolu `DATA_FILE` ile değiştirilebilir.

## API özeti

Tüm API yolları `/api/v1` öneki kullanır. Görev durumları `pending`, `in_progress`, `completed`; öncelikler `low`, `medium`, `high` değerleridir.

| Metot | Yol | Açıklama |
|---|---|---|
| POST | `/api/v1/tasks` | Görev oluştur |
| GET | `/api/v1/tasks` | Filtrele, ara, sırala ve sayfala |
| GET | `/api/v1/tasks/:id` | Görev detayı |
| PATCH | `/api/v1/tasks/:id` | Görevi kısmi güncelle |
| DELETE | `/api/v1/tasks/:id` | Görevi sil (204) |
| GET | `/api/v1/reports/completed` | Tamamlanan görev sayısı |
| GET | `/api/v1/reports/pending` | `pending` görev sayısı |
| GET | `/api/v1/reports/summary` | Toplam, durum ve öncelik özeti |

Liste sorgusu örneği: `GET /api/v1/tasks?status=pending&priority=high&keyword=api&assignee=ayse&page=1&limit=10&sort=createdAt&order=desc`. `limit` 1–100 aralığında olmalıdır. Arama başlık ve açıklamada, assignee filtresi atanan kişi alanında kısmi eşleşme yapar. Filtreler birlikte kullanılabilir.

Görev oluşturma örneği:

```json
{
  "title": "API dokümantasyonunu hazırla",
  "description": "Endpoint örneklerini ekle",
  "priority": "high",
  "assignee": "Ayşe Yılmaz",
  "project": "Taskflow",
  "status": "pending"
}
```

Yanıtlar `{ "success": true, "data": ... }` yapısını kullanır. Liste yanıtında ayrıca sayfalama bilgisi bulunur. Hata yanıtları `{ "success": false, "error": { "message": ..., "details": [...] } }` yapısındadır.

## Testler

```bash
npm test
```

Postman koleksiyonu `postman/Taskflow-API.postman_collection.json` içindedir. Koleksiyondaki istekler CRUD, filtreleme, validation ve rapor kontrollerini içerir. Postman uygulamasına koleksiyonu ve `local.postman_environment.json` ortamını import ederek çalıştırabilirsiniz. Komut satırında ayrıca Newman kurduysanız `newman run postman/Taskflow-API.postman_collection.json -e postman/local.postman_environment.json` komutunu kullanın.

## Proje yapısı

```text
src/
  app.js, server.js, config.js
  controllers/       HTTP istek/yanıt akışı
  middleware/        logger, validation, hata yönetimi
  routes/            görev ve rapor rotaları
  services/          JSON kalıcılığı ve iş kuralları
  utils/             ortak yardımcılar
data/                yerel görev JSON dosyası (gitignore edilir)
docs/                API, kullanım, test ve tanıtım dokümanları
postman/             koleksiyon ve yerel ortam
```

## Dokümanlar

- [Proje tanıtımı](docs/PROJECT_OVERVIEW.md)
- [API referansı](docs/API.md)
- [Kullanım kılavuzu](docs/USAGE.md)
- [Test planı](docs/TEST_PLAN.md)
