# 01_environment.md

## 1. Purpose

Fail ini menerangkan environment rasmi untuk projek 9x_Apps.

9x_Apps mesti dibina dalam struktur Docker/VPS yang telah ditetapkan. Appsmith digunakan sebagai frontend/dashboard, manakala PocketBase digunakan sebagai database tunggal, authentication system, file storage, dan RBAC backend.

## 2. Fixed VPS Folder Structure

Struktur rasmi:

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

## 3. Folder Function

### 3.1 `/vps/appsmith_DB/`

Folder ini digunakan untuk Appsmith.

Appsmith berfungsi sebagai:

- frontend UI
- dashboard
- borang input
- report page
- admin panel
- executive command centre

Appsmith tidak menjadi database utama.

Appsmith tidak menjadi pusat RBAC utama.

### 3.2 `/vps/pocketbase/`

Folder ini digunakan untuk PocketBase.

PocketBase berfungsi sebagai:

- database tunggal
- authentication
- RBAC melalui API Rules
- file storage
- collection management
- pusat kawalan data

Data sebenar berada di:

```text
/vps/pocketbase/pb_data/
```

### 3.3 `/vps/9x_Apps/`

Folder ini digunakan sebagai folder projek dan dokumentasi.

Ia menyimpan:

- truth source
- guideline
- schema planning
- Appsmith page planning
- PocketBase collection planning
- RBAC documentation
- testing checklist
- prompt pembangunan

Folder ini bukan tempat database sebenar.

## 4. Technology Decision

| Area | Decision |
|---|---|
| UI Builder | Appsmith |
| Database | PocketBase sahaja |
| Auth | PocketBase Auth |
| RBAC | PocketBase API Rules |
| File Upload | PocketBase file field |
| Main Documentation | Markdown dalam `/vps/9x_Apps/docs/` |

## 5. Data Flow

Flow rasmi:

```text
User login in Appsmith
        ↓
Appsmith sends email/password to PocketBase Auth API
        ↓
PocketBase validates user
        ↓
PocketBase returns auth token
        ↓
Appsmith stores token temporarily
        ↓
Every Appsmith API request includes token
        ↓
PocketBase checks API Rules
        ↓
PocketBase allows or blocks access
        ↓
Appsmith displays only allowed data
```

## 6. Environment Rule

1. Jangan campur database lain.
2. Jangan simpan data operasi dalam Appsmith.
3. Jangan jadikan Appsmith RBAC sebagai security layer utama.
4. Semua data mesti datang daripada PocketBase API.
5. Semua token auth mesti datang daripada PocketBase.
6. Semua rule access mesti ditentukan di PocketBase.
7. Semua dokumen guideline rasmi mesti berada dalam `/vps/9x_Apps/docs/`.

## 7. Minimum Environment Testing

Sebelum bina modul, pastikan perkara berikut lulus:

- PocketBase boleh dibuka.
- Appsmith boleh dibuka.
- Appsmith boleh call PocketBase API.
- Login Appsmith ke PocketBase berjaya.
- Token PocketBase boleh digunakan dalam API request.
- User inactive tidak boleh akses data.
- User tanpa token tidak boleh baca protected collection.
