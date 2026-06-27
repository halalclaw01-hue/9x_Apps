# Appsmith REST API Queries untuk PocketBase

Appsmith akan connect ke PocketBase melalui REST API Datasource.

## 1. Setup Datasource

Buka Appsmith → **Datasources** → **Create New** → **REST API**

| Field | Value |
|---|---|
| Name | PocketBase |
| URL | http://pocketbase_backend:8090/api |
| Method | GET |
| Headers | Content-Type: application/json |
| Send on page load | No |
| Use in query | Yes |

## 2. Login Query

**Name:** `Login`
**URL:** `http://pocketbase_backend:8090/api/collections/users/auth-with-password`
**Method:** POST
**Body:**
```json
{
  "identity": "{{email_input.text}}",
  "password": "{{pass…text}}"
}
```

**On Success (JS):**
```javascript
storeValue("pb_token", data.token);
storeValue("pb_user", data.record);
navigateTo("Dashboard");
```

## 3. Generic List Query

**Name:** `ListRecords`
**URL:** `http://pocketbase_backend:8090/api/collections/{{collection_name}}/records?perPage=50&page={{pagination.page}}`
**Method:** GET
**Headers:**
```json
{
  "Authorization": "***}}"
}
```

## 4. Generic Create Query

**Name:** `CreateRecord`
**URL:** `http://pocketbase_backend:8090/api/collections/{{collection_name}}/records`
**Method:** POST
**Headers:**
```json
{
  "Authorization": "***}}"
}
```
**Body:** Dynamic JSON (from form)

## 5. Generic Update Query

**Name:** `UpdateRecord`
**URL:** `http://pocketbase_backend:8090/api/collections/{{collection_name}}/records/{{record_id}}`
**Method:** PATCH
**Headers:**
```json
{
  "Authorization": "***}}"
}
```

## 6. Soft Delete

**Name:** `SoftDelete`
**URL:** `http://pocketbase_backend:8090/api/collections/{{collection_name}}/records/{{record_id}}`
**Method:** PATCH
**Headers:**
```json
{
  "Authorization": "***}}"
}
```
**Body:**
```json
{
  "is_deleted": true,
  "deleted_at": "{{new Date().toISOString()}}",
  "deleted_by": "{{appsmith.store.pb_user.id}}",
  "delete_reason": "{{reason_input.text}}"
}
```

## 7. Filter Query (Branch-scoped)

**Name:** `OutletByBranch`
**URL:** `http://pocketbase_backend:8090/api/collections/outlets/records?filter=(branch_id="{{branch_id}}")&sort=-created`
**Method:** GET
**Headers:**
```json
{
  "Authorization": "***}}"
}
```

## 8. Dashboard Stats Query

**Name:** `TodayVisits`
**URL:** `http://pocketbase_backend:8090/api/collections/sales_route_visits/records?filter=(user_id="{{appsmith.store.pb_user.id}}"+visit_date="2026-07-01")&perPage=100`
**Method:** GET
**Headers:**
```json
{
  "Authorization": "***}}"
}
```

## 9. Available Filters

| Filter | Example |
|---|---|
| Equals | `field="value"` |
| Not equals | `field!="value"` |
| Contains | `field~"substring"` |
| Greater than | `field>10` |
| Less than | `field<10` |
| AND | `cond1 && cond2` |
| OR | `cond1 \|\| cond2` |
| Sort asc | `?sort=field` |
| Sort desc | `?sort=-field` |

## 10. User Logout

```javascript
// JS in button
removeValue("pb_token");
removeValue("pb_user");
navigateTo("Login");
```
