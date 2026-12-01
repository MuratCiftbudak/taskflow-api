# API Referansı

Base URL: `http://localhost:3000/api/v1`. İstek gövdeleri `Content-Type: application/json` olmalıdır.

## Görev modeli

`id` UUID’dir. `title` zorunlu, 1–200 karakterdir. `description` en fazla 5000 karakterdir. `status`: `pending | in_progress | completed` (varsayılan `pending`). `priority`: `low | medium | high` (varsayılan `medium`). `assignee` ve `project` en fazla 120 karakterlik dizelerdir. `createdAt` ve `updatedAt` ISO zaman damgasıdır.

## CRUD

### `POST /tasks`

Yeni görev oluşturur; `201 Created` döndürür.

```json
{ "title": "Rapor endpointlerini ekle", "description": "Özet ve sayaçlar", "priority": "high", "assignee": "Musa", "project": "Taskflow" }
```

### `GET /tasks`

Query parametreleri: `status`, `priority`, `assignee`, `keyword`, `page` (varsayılan 1), `limit` (varsayılan 10, 1–100), `sort` (`createdAt`, `updatedAt`, `title`, `priority`, `status`, `assignee`), `order` (`asc|desc`). Filtreler birlikte uygulanır. Arama başlık ve açıklamada yapılır.

```json
{ "success": true, "data": [], "pagination": { "page": 1, "limit": 10, "total": 0, "totalPages": 0 } }
```

### `GET /tasks/:id`

Görev detayını getirir. Kimlik bulunamazsa `404` döndürür.

### `PATCH /tasks/:id`

Gönderilen geçerli alanları kısmi günceller ve `updatedAt` değerini yeniler. Boş güncelleme kabul edilmez.

### `DELETE /tasks/:id`

Görevi siler ve `204 No Content` döndürür. Bulunmayan görev `404` verir.

## Raporlar

- `GET /reports/completed` → `{ "success": true, "data": { "count": 2 } }`
- `GET /reports/pending` → yalnızca `pending` durumundaki görevlerin sayısı.
- `GET /reports/summary` → toplam, durumlara ve önceliklere göre sayılar.

## Sağlık ve hatalar

`GET /health` uygulama durumunu verir. Hata biçimi:

```json
{ "success": false, "error": { "message": "Validation failed.", "details": [{ "field": "title", "message": "Title is required." }] } }
```

HTTP kodları: `200` başarılı okuma/güncelleme, `201` oluşturma, `204` silme, `400` doğrulama/parametre hatası, `404` bulunamadı, `500` beklenmeyen sunucu hatası.
