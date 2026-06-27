# Appsmith Pages — Fasa 10

## Page 1: Login

**Route:** `/app/login`

**Komponen:**
- Email input
- Password input
- Login button

**Backend:** POST PB → `/api/collections/users/auth-with-password`

**On success:**
```javascript
storeValue("pb_token", data.token);
storeValue("pb_user", data.record);
navigateTo("Dashboard");
```

**On error:** Display error message

## Page 2: Dashboard

**Route:** `/app/dashboard`

**Komponen:**
- Sidebar (navigation)
- Welcome message with user name
- Quick stats cards (role-based)

**Channel filtering:** Show stats based on user.channel
- sales_route: visits today, collections today, target progress
- tender: active tenders, upcoming submissions
- rahmah: active programs, total sales
- admin/all: all channels summary

## Sidebar Navigation

| Menu Item | Icon | Visibility |
|---|---|---|
| Dashboard | home | All |
| Sales Route (group) | | sales_route / admin |
| ├ Outlets | building | sales_route / admin |
| ├ Visits | clipboard | sales_route / admin |
| ├ Invoices | file-invoice | sales_route / admin |
| ├ Collections | cash | sales_route / admin |
| └ Expenses | receipt | sales_route / admin |
| Tender (group) | | tender / admin |
| ├ Clients | users | tender / admin |
| ├ Tenders | file-contract | tender / admin |
| ├ Documents | folder | tender / admin |
| ├ Costings | calculator | tender / admin |
| └ Results | trophy | tender / admin |
| Jualan Rahmah (group) | | rahmah / admin |
| ├ Programs | calendar | rahmah / admin |
| ├ Sales | shopping-cart | rahmah / admin |
| ├ Costs | money-bill | rahmah / admin |
| └ Beneficiaries | heart | rahmah / admin |
| Reports | chart-bar | management_viewer / admin |
| Admin (group) | | admin / super_admin |
| ├ Users | user-cog | admin / super_admin |
| └ Settings | cog | admin / super_admin |
