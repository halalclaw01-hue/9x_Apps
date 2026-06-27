# Appsmith Manual Setup (Langkah Manual)

## Langkah 1: Buka Browser

Buka URL: **http://45.119.200.76:8084**

## Langkah 2: Buat Admin Account

Isi borang:

| Field | Value |
|---|---|
| Email | admin@9xapps.com |
| Password | admin123 |
| Nama | Admin 9x |
| Instance Name | 9x_Apps |

## Langkah 3: Buat Workspace

Selepas login, sistem akan minta buat workspace:
- Nama: **9x_Apps Workspace**

## Langkah 4: Setup Datasource

1. Click **Datasources** di sidebar
2. Click **Create New** → **REST API**
3. Isi:

| Field | Value |
|---|---|
| Name | PocketBase |
| URL | http://pocketbase_backend:8090/api |
| Headers | Content-Type: application/json |
| Send on page load | Yes |

4. Click **Save**

## Langkah 5: Test Connection

Buat query baru:
```
GET /api/collections/outlets/records?perPage=1
```
Header:
```
Authorization: Bearer {{appsmith.store.pb_token}}
```

Verify response returns data.

## Langkah 6: Import Existing Users

Users sedia ada dalam PocketBase untuk testing:

| Email | Password | Role |
|---|---|---|
| admin@9xapps.com | admin123 | admin |
| sales1@9xapps.com | sales123 | sales_route_user |
| sales2@9xapps.com | sales123 | sales_route_user |
| tender1@9xapps.com | tender123 | tender_user |
| tender2@9xapps.com | tender123 | tender_user |
| rahmah1@9xapps.com | rahmah123 | rahmah_user |
| rahmah2@9xapps.com | rahmah123 | rahmah_user |
| mgmt@9xapps.com | mgmt12345 | management_viewer |
| finance@9xapps.com | finance123 | finance_user |

## Troubleshooting

**Problem:** Cannot connect to PocketBase
**Solution:** Pastikan container Appsmith berada dalam network `pocketbase_default`
```bash
docker network connect pocketbase_default 9x_appsmith
```

**Problem:** 502 Bad Gateway
**Solution:** Tunggu 20-30 saat untuk backend start sepenuhnya

**Problem:** Login return 401
**Solution:** Guna browser UI untuk login pertama kali

