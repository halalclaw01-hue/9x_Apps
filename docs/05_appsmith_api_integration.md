# 05_appsmith_api_integration.md

## 1. PocketBase REST API untuk Appsmith

Appsmith akan guna PocketBase REST API terus. Tiada backend proxy diperlukan.

## 2. Base URL

```
http://host.docker.internal:8090/api
```

Kalau tak support host.docker.internal, guna IP Docker bridge:

```
http://172.17.0.1:8090/api
```

## 3. Authentication

### Login

```
POST /api/collections/users/auth-with-password
Body: { "identity": "email@example.com", "password": "..." }
Response: { "token": "eyJ...", "record": { ... } }
```

Simpan token dalam Appsmith store:

```javascript
// On login success
storeValue("pb_token", data.token);
storeValue("pb_user", data.record);
```

### Setiap API call perlu header

```
Authorization: Bearer {{appsmith.store.pb_token}}
```

## 4. CRUD Patterns

### List Records

```
GET /api/collections/{collection_name}/records?perPage=50&page=1
```

Filter:
```
GET /api/collections/outlets/records?filter=(branch_id="abc123")
```

Sort:
```
GET /api/collections/tenders/records?sort=-created
```

### Get Single Record

```
GET /api/collections/{collection_name}/records/{id}
```

### Create Record

```
POST /api/collections/{collection_name}/records
Body: { "field1": "value1", "field2": "value2" }
```

### Update Record

```
PATCH /api/collections/{collection_name}/records/{id}
Body: { "field1": "new_value" }
```

### Soft Delete

```
PATCH /api/collections/{collection_name}/records/{id}
Body: { "is_deleted": true, "deleted_at": "2026-07-01T00:00:00Z", "deleted_by": "user_id", "delete_reason": "reason" }
```

## 5. Collections by Channel

### Sales Route Collections
| Collection | CRUD | Notes |
|---|---|---|
| outlets | All | Salesman assigned_to filter |
| sales_route_visits | All | Salesman only own |
| sales_route_sales_invoices | All | Visit related |
| sales_route_collections | All | Invoice related |
| sales_route_targets | View | Admin can create/update |
| sales_route_expenses | All | Need approval |

### Tender Collections
| Collection | CRUD | Notes |
|---|---|---|
| clients | All | |
| tenders | All | Multi-level approval |
| tender_documents | All | File uploads |
| tender_costings | All | |
| tender_quotations | All | |
| tender_approvals | All | |
| tender_results | All | |
| tender_activities | All | |

### Rahmah Collections
| Collection | CRUD | Notes |
|---|---|---|
| rahmah_programs | All | |
| rahmah_products_per_program | All | |
| rahmah_sales | All | |
| rahmah_stock_movements | All | |
| rahmah_costs | All | |
| rahmah_beneficiaries | All | |

### Control Collections
| Collection | CRUD | Notes |
|---|---|---|
| kpi_targets | View | Admin create/update |
| activity_logs | No write | Auto-generated |
| notifications | View/Mark read | |

## 6. Appsmith Query Template

Basic pattern untuk setiap API call dalam Appsmith:

```javascript
// In Appsmith query editor
{
  url: "http://host.docker.internal:8090/api/collections/outlets/records",
  method: "GET",
  headers: {
    "Authorization": "Bearer {{appsmith.store.pb_token}}"
  }
}
```

## 7. Role-Based UI Notes

| Role | What They See |
|---|---|
| sales_route_user | Outlets, Visits, Invoices, Collections, Targets, Expenses |
| tender_user | Clients, Tenders + sub-collections |
| rahmah_user | Rahmah Programs + sub-collections |
| admin | Everything + create/update |
| management_viewer | Everything read-only |
| super_admin | Everything + delete |

## 8. Environment Variables (Appsmith Settings)

Set these in Appsmith Settings → Config Variables:

```
PB_URL = http://host.docker.internal:8090
PB_ADMIN_URL = http://host.docker.internal:8090/api/collections
```


## 9. Appsmith Setup (Manual)

Appsmith 9x_Apps (port 8084) memerlukan setup manual melalui UI buat kali pertama:

1. Buka **http://45.119.200.76:8084**
2. Isi superadmin: admin@9xapps.com / admin123
3. Create workspace "9x_Apps Workspace"
4. Add REST API datasource → URL: http://pocketbase_backend:8090/api
5. Sedia untuk develop

Rujuk `/vps/9x_Apps/docs/pages/06_appsmith_manual_setup.md` untuk details.
