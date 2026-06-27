# 00_TRUTH_SOURCE_9X_APPS

## 1. Project Name

**9x_Apps**

## 2. Purpose

9x_Apps ialah aplikasi pemborong/distributor untuk memantau dan mengurus 3 saluran pendapatan utama:

1. **Sales Route**
2. **Tender**
3. **Jualan Rahmah**

Matlamat utama aplikasi ini ialah membantu syarikat mencapai sasaran **9x Sales** melalui pemantauan prestasi harian, KPI, aktiviti jualan, tender, program Rahmah, kutipan, margin, kos, stok, dan pencapaian semua channel dalam satu sistem bersepadu.

## 3. Fixed Environment Structure

Struktur Docker/VPS yang mesti dipatuhi:

```text
/vps/
├── appsmith_DB/
│   ├── docker-compose.yml
│   └── stacks/
│
├── pocketbase/
│   ├── docker-compose.yml
│   └── pb_data/
│
└── 9x_Apps/
    ├── README.md
    └── docs/
        ├── 00_TRUTH_SOURCE_9X_APPS.md
        ├── 01_environment.md
        ├── 02_roles_rbac.md
        ├── 03_pocketbase_collections.md
        └── 04_appsmith_pages.md
```

## 4. Fixed Technology Decision

Keputusan teknologi rasmi:

| Component | Technology |
|---|---|
| Frontend / UI / Dashboard | Appsmith |
| Database | PocketBase sahaja |
| Authentication | PocketBase Auth |
| RBAC / Access Control | PocketBase API Rules |
| File Storage | PocketBase file field / pb_data |
| Project Guideline | Markdown files dalam `/vps/9x_Apps/docs/` |

## 5. Database Rule

**PocketBase ialah satu-satunya database untuk 9x_Apps.**

Jangan cadang atau gunakan:

- PostgreSQL
- Prisma
- Supabase
- MySQL
- MongoDB
- Firebase
- External database lain

Semua data aplikasi mesti disimpan dalam PocketBase.

## 6. RBAC Rule

RBAC utama mesti dibuat di **PocketBase API Rules**, bukan di Appsmith.

Prinsip rasmi:

```text
Appsmith = UI / form / dashboard / report
PocketBase = database / auth / RBAC / API rules / truth source data
```

Appsmith tidak boleh menjadi tempat utama untuk menapis data sensitif.

## 7. Official Roles

Role rasmi 9x_Apps:

```text
super_admin
admin
sales_route_user
tender_user
rahmah_user
management_viewer
```

Jangan tambah role lain tanpa mengemas kini fail truth source ini.

## 8. Official Channels

Channel rasmi 9x_Apps:

```text
sales_route
tender
jualan_rahmah
all
```

Gunakan nama ini secara konsisten dalam PocketBase, Appsmith, API query, dashboard, report, dan seed data.

## 9. MVP Collections

MVP rasmi menggunakan **27 collections**.

### A. Core System

1. users
2. branches
3. zones
4. products

### B. Sales Route

5. outlets
6. sales_route_visits
7. sales_route_sales_invoices
8. sales_route_collections
9. sales_route_targets
10. sales_route_expenses

### C. Tender

11. clients
12. tenders
13. tender_documents
14. tender_costings
15. tender_quotations
16. tender_approvals
17. tender_results
18. tender_activities

### D. Jualan Rahmah

19. rahmah_programs
20. rahmah_products_per_program
21. rahmah_sales
22. rahmah_stock_movements
23. rahmah_costs
24. rahmah_beneficiaries

### E. Control, KPI & Audit

25. kpi_targets
26. activity_logs
27. notifications

## 10. Advanced Collections — Do Not Build First

Collection berikut tidak dibina dalam MVP awal:

```text
kanban_boards
kanban_columns
kanban_cards
kanban_card_activities
kanban_card_attachments
approval_requests
files_registry
system_settings
```

Collection advanced hanya boleh dibuat selepas MVP 27 collections stabil, RBAC lulus ujian, dan Appsmith pages utama berfungsi.

## 11. Official Build Phases

Bina 9x_Apps mengikut fasa berikut:

1. **Environment & Foundation**
2. **RBAC Core**
3. **Sales Route Module**
4. **Tender Module**
5. **Jualan Rahmah Module**
6. **Executive Command Centre**
7. **Audit, Notification & Report**

Jangan bina semua sekali gus.

## 12. Main Appsmith Pages

Page rasmi Appsmith:

```text
01_Login
02_Command_Centre
03_KPI_Targets
04_Reports

10_Sales_Route_Dashboard
11_Outlet_List
12_Outlet_Form
13_Visit_Form
14_Sales_Invoice_Form
15_Collection_Form
16_Expense_Form
17_Sales_Target

20_Tender_Dashboard
21_Client_List
22_Client_Form
23_Tender_Register
24_Document_Checklist
25_Costing_Form
26_Quotation_Form
27_Approval_Form
28_Result_Form
29_Tender_Activity

30_Rahmah_Dashboard
31_Program_List
32_Program_Form
33_Product_Allocation
34_Rahmah_Sales_Form
35_Stock_Movement
36_Cost_Form
37_Beneficiary_Form

90_User_Management
91_Notifications
92_Audit_Log
```

## 13. Computed Field Rule

Field berikut tidak boleh menjadi input manual user biasa:

```text
achieved_sales
achieved_visit
achieved_collection
actual_revenue
total_visitors
total_cost
total_revenue
gross_margin
qty_sold
qty_remaining
```

Field tersebut mesti dikira daripada transaksi sebenar atau dikemaskini oleh admin/system logic sahaja.

## 14. Naming Standard

### Channel

Gunakan:

```text
sales_route
tender
jualan_rahmah
all
```

### GPS Field

Gunakan:

```text
latitude
longitude
```

### Owner Field

Gunakan ikut konteks:

```text
user_id
assigned_to
pic_id
team_members
sold_by
created_by
approved_by
```

## 15. Non-Negotiable Rules

1. PocketBase sahaja sebagai database.
2. Appsmith hanya UI dan API consumer.
3. RBAC utama di PocketBase API Rules.
4. Jangan guna Appsmith RBAC sebagai security layer utama.
5. Jangan tambah database lain.
6. Jangan bina advanced collections sebelum MVP stabil.
7. Jangan campur nama channel.
8. Jangan jadikan computed field sebagai input manual.
9. Test RBAC selepas setiap fasa.
10. Semua approval dan perubahan penting mesti masuk activity_logs.

## 16. Final Objective

9x_Apps mesti menjadi sistem pemborong bersepadu yang membolehkan Sales Route, Tender dan Jualan Rahmah bergerak sebagai 3 channel pendapatan utama yang boleh dipantau, diukur, dikawal, dan dianalisis melalui satu Executive Command Centre.
