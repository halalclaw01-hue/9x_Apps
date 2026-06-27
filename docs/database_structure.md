# 9x_Apps — Database Schema Terperinci (v2)

**Disediakan untuk:** Salestrak 9x
**3 Saluran:** Sales Route, Tender, Jualan Rahmah
**Prinsip:** Appsmith = UI kosong | PocketBase = database + auth + RBAC

---

## A. SISTEM / MASTER DATA

### users — Pengguna sistem (PocketBase built-in + tambahan)
Multi-user: ✅ Setiap channel ada ramai user

| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| email | text | Login |
| password | text | Login (hashed by PB) |
| name | text | Nama penuh |
| role | select | super_admin, admin, sales_route_user, tender_user, rahmah_user, management_viewer |
| channel | select | sales_route, tender, jualan_rahmah, all |
| branch_id | relation -> branches | Cawangan |
| zone_id | relation -> zones | Zon |
| phone | text | No telefon |
| employee_id | text | No pekerja |
| is_active | boolean | Status aktif |
| avatar | file | Gambar profil |
| last_login | date | Tarikh last login |
| created_at | date | |
| updated_at | date | |

### branches — Cawangan syarikat
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| name | text | Nama cawangan |
| code | text | Kod cawangan |
| address | text | Alamat lengkap |
| city | text | Bandar |
| state | text | Negeri |
| zone_id | relation -> zones | Zon |
| phone | text | No telefon cawangan |
| email | text | Email cawangan |
| is_active | boolean | Status aktif |
| created_at | date | |
| updated_at | date | |

### zones — Zon operasi
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| name | text | Nama zon (Utara, Selatan, Timur, Sabah/Sarawak etc) |
| code | text | Kod zon |
| region | text | Region |
| is_active | boolean | |
| created_at | date | |

### products — Senarai produk
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| code | text | Kod produk |
| name | text | Nama produk |
| category | text | Kategori (makanan, minuman, household, etc) |
| description | text | Penerangan |
| unit | text | unit, kotak, pak, kg, liter |
| default_price | number | Harga biasa |
| cost_price | number | Harga kos |
| supplier_id | text | Pembekal |
| is_active | boolean | |
| image | file | Gambar produk |
| created_at | date | |
| updated_at | date | |

---

## B. SALES ROUTE MODULE — CRM + KANBAN

Modul ini menggunakan **Kanban Board** untuk mengurus prospek/jualan dari mula hingga menang. Setiap lead bergerak melalui stage: Prospect -> Qualified -> Demo Scheduled -> Closed Won / Closed Lost.

### kanban_boards — Papan kanban (boleh ada banyak papan)
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| name | text | Nama papan (Sales Route Q1 2026, etc) |
| channel | select | sales_route, tender, jualan_rahmah, all |
| branch_id | relation -> branches | (optional) |
| is_active | boolean | |
| created_by | relation -> users | |
| created_at | date | |
| updated_at | date | |

### kanban_columns — Lajur dalam papan kanban
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| board_id | relation -> kanban_boards | |
| name | text | Nama lajur (Prospect, Qualified, etc) |
| position | number | Urutan (1,2,3,4,5) |
| color | text | Warna lajur (untuk UI) |
| wip_limit | number | Had kerja dalam proses (optional) |
| created_at | date | |

**Default columns untuk Sales Route (CRM Kanban):**
1. Prospect — Lead baru, belum qualified
2. Qualified — Lead dah dikenalpasti berpotensi
3. Demo Scheduled — Janji temu/demo produk
4. Negotiation — Dalam rundingan harga/term
5. Closed Won — Berjaya dapat order
6. Closed Lost — Gagal (sebab: harga, tiada minat, competitor, etc)

### kanban_cards — Kad lead/prospek (ini adalah jualan dalam Kanban)
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| board_id | relation -> kanban_boards | |
| column_id | relation -> kanban_columns | Lajur semasa |
| card_title | text | Tajuk kad |
| company_name | text | Nama syarikat/outlet |
| contact_person | text | Nama contact |
| contact_phone | text | |
| contact_email | text | |
| source | select | referral, walk-in, cold call, event, social media, existing customer, lain-lain |
| expected_value | number | Nilai jangkaan RM |
| probability | number | Kebarangkalian % |
| expected_close_date | date | Target tutup |
| priority | select | high, medium, low |
| assigned_to | relation -> users | Salesman assigned |
| stage_history | json | Rekod pergerakan (array: {from, to, date, user}) |
| notes | text | |
| tags | text | Tag (untuk filter) |
| created_by | relation -> users | |
| created_at | date | |
| updated_at | date | |

### kanban_card_activities — Aktiviti pada kad
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| card_id | relation -> kanban_cards | |
| activity_type | select | call, email, meeting, site_visit, demo, follow_up, note, lain-lain |
| subject | text | |
| description | text | |
| activity_date | date | |
| next_action | text | |
| next_action_date | date | |
| created_by | relation -> users | |
| created_at | date | |

### kanban_card_attachments — Lampiran pada kad
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| card_id | relation -> kanban_cards | |
| file_name | text | |
| file | file | |
| file_type | text | PDF, JPG, DOC |
| notes | text | |
| created_by | relation -> users | |
| created_at | date | |

### outlets — Senarai pelanggan tetap (untuk yang dah Closed Won)
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| card_id | relation -> kanban_cards | (optional, pautan dari kanban) |
| code | text | Kod outlet |
| name | text | Nama kedai/outlet |
| business_type | select | kedai runcit, farmasi, restoran, mini market, supermarket, wholesale, lain-lain |
| address | text | Alamat lengkap |
| city | text | |
| state | text | |
| postcode | text | |
| latitude | number | GPS |
| longitude | number | |
| zone_id | relation -> zones | |
| branch_id | relation -> branches | |
| contact_person | text | |
| contact_phone | text | |
| contact_email | text | |
| credit_limit | number | Had kredit |
| payment_terms | select | cash 7 hari, 14 hari, 30 hari, COD |
| price_tier | select | Tier A, Tier B, Tier C |
| route_code | text | Kod route R001-R999 |
| visit_frequency | select | 1x/minggu, 2x/minggu, 1x/bulan |
| last_visit_date | date | |
| status | select | aktif, tidak aktif, blacklist |
| notes | text | |
| assigned_to | relation -> users | Salesman utama |
| is_active | boolean | |
| created_at | date | |
| updated_at | date | |

### sales_route_visits — Lawatan harian ke outlet
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| outlet_id | relation -> outlets | |
| user_id | relation -> users | Salesman |
| visit_date | date | |
| visit_time_in | time | |
| visit_time_out | time | |
| visit_type | select | regular, follow-up, new business, collection |
| visit_status | select | completed, cancelled, reschedule, outlet tutup |
| purpose | text | |
| notes | text | |
| order_taken | boolean | |
| order_amount | number | |
| collection_amount | number | |
| outstanding_balance | number | |
| photo | file | |
| gps_lat | number | |
| gps_lon | number | |
| next_visit_date | date | |
| created_at | date | |
| updated_at | date | |

### sales_route_sales_invoices — Invois jualan
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| visit_id | relation -> sales_route_visits | |
| outlet_id | relation -> outlets | |
| user_id | relation -> users | |
| invoice_no | text | |
| invoice_date | date | |
| product_id | relation -> products | |
| product_name | text | Denormalized |
| qty | number | |
| unit | text | |
| unit_price | number | |
| discount_percent | number | |
| discount_amount | number | |
| gst_tax | number | |
| total_amount | number | |
| payment_type | select | cash, credit, transfer, cek |
| payment_status | select | paid, unpaid, partial, overdue |
| due_date | date | |
| delivery_status | select | pending, delivered, partial |
| notes | text | |
| created_at | date | |
| updated_at | date | |

### sales_route_collections — Kutipan bayaran
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| outlet_id | relation -> outlets | |
| user_id | relation -> users | |
| invoice_id | relation -> sales_route_sales_invoices | (optional) |
| collection_date | date | |
| collection_type | select | cash, cheque, transfer, giro |
| amount | number | |
| reference_no | text | No cek/referensi |
| bank | text | |
| receipt_no | text | |
| aging_days | number | |
| notes | text | |
| created_at | date | |

### sales_route_targets — Sasaran bulanan
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| user_id | relation -> users | |
| branch_id | relation -> branches | |
| month | text | YYYY-MM |
| target_sales_amount | number | |
| target_visit_count | number | |
| target_new_outlet | number | |
| target_collection | number | |
| achieved_sales | number | Auto |
| achieved_visit | number | Auto |
| achieved_new_outlet | number | Auto |
| achieved_collection | number | Auto |
| bonus_eligible | boolean | |
| notes | text | |
| created_at | date | |

### sales_route_expenses — Belanja operasi
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| user_id | relation -> users | |
| visit_id | relation -> sales_route_visits | (optional) |
| expense_date | date | |
| expense_type | select | minyak, tol, parking, makan, penginapan, lain-lain |
| amount | number | |
| receipt_file | file | |
| notes | text | |
| approved_by | relation -> users | |
| approval_status | select | pending, approved, rejected |
| created_at | date | |

---

## C. TENDER MODULE — CRM LENGKAP + KANBAN

Tender juga guna Kanban: Lead -> Qualification -> Quotation -> Submission -> Evaluation -> Closed Won / Lost

### tenders — Rekod tender utama
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| kanban_card_id | relation -> kanban_cards | (optional, pautan kanban) |
| kanban_column_id | relation -> kanban_columns | Lajur semasa |
| tender_no | text | |
| title | text | |
| client_id | relation -> clients | |
| client_name | text | Denormalized |
| category | select | bekalan, perkhidmatan, kontrak, perundingan, pembinaan |
| source | select | ePerolehan, direct, panel, swasta |
| reference_no | text | |
| tender_date | date | |
| closing_date | date | |
| submission_date | date | |
| location | text | |
| duration_months | number | |
| estimated_value | number | |
| submitted_value | number | |
| bond_required | boolean | |
| bond_amount | number | |
| bond_expiry | date | |
| documents_status | select | incomplete, complete, submitted |
| costing_status | select | not_started, in_progress, completed, approved |
| approval_status | select | draft, pending_hod, pending_finance, pending_md, approved, rejected |
| submission_status | select | not_submitted, submitted, acknowledged |
| result | select | pending, menang, kalah, revoked |
| result_date | date | |
| awarded_value | number | |
| contract_no | text | |
| contract_start | date | |
| contract_end | date | |
| margin_percent | number | |
| margin_amount | number | |
| pic_id | relation -> users | |
| team_members | json | array of user_id |
| notes | text | |
| status | select | baru, in_progress, submitted, evaluation, menang, kalah, revoked |
| created_at | date | |
| updated_at | date | |

### clients — Pelanggan/agensi tender
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| name | text | |
| registration_no | text | SSM/ROC |
| address | text | |
| city | text | |
| state | text | |
| category | select | kerajaan, GLC, swasta, NGO |
| sector | select | pendidikan, kesihatan, pertanian, infrastruktur, IT, lain-lain |
| contact_person | text | |
| contact_phone | text | |
| contact_email | text | |
| website | url | |
| rating | select | A, B, C |
| is_active | boolean | |
| notes | text | |
| created_at | date | |

### tender_documents — Dokumen tender
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| tender_id | relation -> tenders | |
| document_name | text | |
| document_type | select | borang tender, spesifikasi, lukisan, surat akuan, kewangan, teknikal, lain-lain |
| file | file | |
| received_date | date | |
| submitted_date | date | |
| submitted | boolean | |
| notes | text | |
| created_at | date | |

### tender_costings — Kos dan margin
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| tender_id | relation -> tenders | |
| item_name | text | |
| category | select | material, buruh, pengangkutan, overhead, sub-kontrak, lain-lain |
| quantity | number | |
| unit | text | |
| unit_cost | number | |
| total_cost | number | |
| selling_price | number | |
| margin_per_item | number | |
| supplier_name | text | |
| supplier_quote_ref | text | |
| notes | text | |
| created_at | date | |

### tender_quotations — Sejarah quotation
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| tender_id | relation -> tenders | |
| version | number | |
| total_amount | number | |
| quotation_date | date | |
| prepared_by | relation -> users | |
| approved_by | relation -> users | |
| status | select | draft, submitted, revised, approved |
| file | file | |
| notes | text | |
| created_at | date | |

### tender_approvals — Aliran kelulusan (multi-level)
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| tender_id | relation -> tenders | |
| approver_id | relation -> users | |
| approval_level | select | HOD, Finance, MD |
| status | select | pending, approved, rejected, returned |
| remark | text | |
| approved_date | date | |
| created_at | date | |

### tender_results — Keputusan tender
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| tender_id | relation -> tenders | |
| result | select | menang, kalah, revoked |
| result_date | date | |
| announced_value | number | |
| our_ranking | number | |
| winner_name | text | (jika kalah) |
| winner_amount | number | |
| reason_lost | select | harga tinggi, teknikal rendah, pengalaman kurang, tidak lengkap, lain-lain |
| remarks | text | |
| award_letter_file | file | |
| created_at | date | |

### tender_activities — Aktiviti tender
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| tender_id | relation -> tenders | |
| user_id | relation -> users | |
| activity_type | select | site_visit, meeting, call, email, follow_up, lain-lain |
| subject | text | |
| description | text | |
| activity_date | date | |
| next_action | text | |
| next_action_date | date | |
| created_at | date | |

---

## D. JUALAN RAHMAH MODULE — CRM LENGKAP + KANBAN

Jualan Rahmah juga boleh guna Kanban jika mahu: Planning -> Active -> Completed. Tapi default flow: Program -> Product Allocation -> Sales -> Stock -> Cost.

### rahmah_programs — Program jualan rahmah
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| kanban_card_id | relation -> kanban_cards | (optional) |
| kolumn_id | relation -> kanban_columns | |
| program_code | text | |
| program_name | text | |
| program_type | select | jualan rahmah, jualan subsidi, jualan komuniti, bazar rahmah, gotong royong |
| description | text | |
| location | text | |
| address | text | |
| city | text | |
| state | text | |
| zone_id | relation -> zones | |
| start_date | date | |
| end_date | date | |
| duration_days | number | |
| operating_hours | text | |
| target_visitors | number | |
| total_visitors | number | Auto |
| budget_amount | number | |
| total_cost | number | Auto |
| total_revenue | number | Auto |
| gross_margin | number | Auto |
| pic_id | relation -> users | Person in charge |
| team_members | json | Array of user_id (multi-user) |
| status | select | planning, active, completed, cancelled |
| report_file | file | |
| notes | text | |
| is_active | boolean | |
| photos | file | Gambar program |
| created_at | date | |

### rahmah_products_per_program — Peruntukkan produk setiap program
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| program_id | relation -> rahmah_programs | |
| product_id | relation -> products | |
| product_name | text | Denormalized |
| allocated_qty | number | |
| unit | text | |
| normal_price | number | |
| rahmah_price | number | |
| discount_percent | number | |
| total_allocated_value | number | allocated * normal_price |
| total_rahmah_value | number | allocated * rahmah_price |
| subsidy_amount | number | allocated * (normal - rahmah) |
| qty_sold | number | Auto |
| qty_remaining | number | allocated - sold |
| status | select | active, sold_out, returned |
| notes | text | |
| created_at | date | |

### rahmah_sales — Transaksi jualan rahmah
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| program_id | relation -> rahmah_programs | |
| product_alloc_id | relation -> rahmah_products_per_program | |
| product_id | relation -> products | |
| product_name | text | Denormalized |
| receipt_no | text | |
| sale_date | date | |
| qty | number | |
| unit_price | number | |
| total_amount | number | |
| payment_method | select | cash, touch_n_go, QR, transfer |
| customer_name | text | |
| customer_phone | text | |
| customer_ic | text | |
| is_beneficiary | boolean | |
| remarks | text | |
| sold_by | relation -> users | Multi-user |
| created_at | date | |

### rahmah_stock_movements — Pergerakan stok
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| program_id | relation -> rahmah_programs | |
| product_id | relation -> products | |
| product_name | text | Denormalized |
| movement_type | select | stock_in, stock_out, return, damaged, transferred |
| qty | number | |
| reference_no | text | No DO/Invoice |
| source | text | |
| destination | text | |
| handled_by | relation -> users | |
| notes | text | |
| created_at | date | |

### rahmah_costs — Kos program
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| program_id | relation -> rahmah_programs | |
| cost_category | select | sewa_tapak, khemah, meja, pengangkutan, pekerja, promosi, elektrik, air, permit, lain-lain |
| description | text | |
| amount | number | |
| vendor_name | text | |
| receipt_file | file | |
| paid_by | relation -> users | |
| payment_status | select | paid, unpaid, pending |
| payment_date | date | |
| notes | text | |
| created_at | date | |

### rahmah_beneficiaries — Penerima manfaat (laporan impak)
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| program_id | relation -> rahmah_programs | |
| name | text | |
| ic_no | text | |
| phone | text | |
| address | text | |
| age | number | |
| gender | select | lelaki, perempuan |
| category | select | B40, M40, OKU, warga_emas, pelajar, lain-lain |
| benefit_received | text | |
| value_received | number | |
| feedback | text | |
| created_at | date | |

---

## E. KPI, LAPORAN & SISTEM

### kpi_targets — Sasaran bulanan/tahunan semua channel
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| channel | select | sales_route, tender, jualan_rahmah, all |
| branch_id | relation -> branches | (optional) |
| year | number | |
| month | number | 1-12 |
| target_revenue | number | |
| target_visit | number | Sales route |
| target_new_outlet | number | |
| target_tender_submission | number | |
| target_tender_win_value | number | |
| target_rahmah_program | number | |
| target_rahmah_revenue | number | |
| target_new_lead | number | Kanban leads |
| actual_revenue | number | Auto |
| notes | text | |
| created_at | date | |

### activity_logs — Audit trail
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| user_id | relation -> users | |
| action | select | create, update, delete, view, login, logout, move_card |
| collection_name | text | |
| record_id | text | |
| old_value | json | |
| new_value | json | |
| ip_address | text | |
| created_at | date | |

### notifications — Pemberitahuan
| Field | Type | Notes |
|---|---|---|
| id | text (auto) | PK |
| user_id | relation -> users | |
| type | select | alert, reminder, info, approval |
| title | text | |
| message | text | |
| channel_related | select | sales_route, tender, rahmah, general |
| reference_id | text | |
| is_read | boolean | |
| read_at | date | |
| created_at | date | |

---

## RINGKASAN COLLECTION

| Kumpulan | Collection | Bil Fields (approx) |
|---|---|---|
| **System** | users, branches, zones, products | 6 collections |
| **Kanban** | kanban_boards, kanban_columns, kanban_cards, kanban_card_activities, kanban_card_attachments | 5 collections |
| **Sales Route** | outlets, sales_route_visits, sales_route_sales_invoices, sales_route_collections, sales_route_targets, sales_route_expenses | 6 collections |
| **Tender** | clients, tenders, tender_documents, tender_costings, tender_quotations, tender_approvals, tender_results, tender_activities | 8 collections |
| **Jualan Rahmah** | rahmah_programs, rahmah_products_per_program, rahmah_sales, rahmah_stock_movements, rahmah_costs, rahmah_beneficiaries | 6 collections |
| **KPI & System** | kpi_targets, activity_logs, notifications | 3 collections |
| **TOTAL** | | **34 collections** |

---

## MULTI-USER RINGKASAN

Setiap collection yang ada field `user_id`, `assigned_to`, `pic_id` atau `sold_by` menunjukkan ianya **multi-user** — ramai user boleh beroperasi dalam channel yang sama.

| Channel | Collection Multi-User |
|---|---|
| **Sales Route** | kanban_cards (assigned_to), outlets (assigned_to), sales_route_visits (user_id), sales_route_sales_invoices (user_id), sales_route_collections (user_id), sales_route_targets (user_id), sales_route_expenses (user_id) |
| **Tender** | kanban_cards (assigned_to), tenders (pic_id, team_members), tender_activities (user_id) |
| **Jualan Rahmah** | kanban_cards (assigned_to), rahmah_programs (pic_id, team_members), rahmah_sales (sold_by) |
