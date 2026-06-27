# 03_pocketbase_collections.md

## 1. Purpose

Fail ini menerangkan collection PocketBase rasmi untuk MVP 9x_Apps.

MVP menggunakan 27 collections sahaja. Advanced collections seperti Kanban ditangguhkan sehingga core modules stabil.

## 2. MVP Collection List

```text
A. Core System
1. users
2. branches
3. zones
4. products

B. Sales Route
5. outlets
6. sales_route_visits
7. sales_route_sales_invoices
8. sales_route_collections
9. sales_route_targets
10. sales_route_expenses

C. Tender
11. clients
12. tenders
13. tender_documents
14. tender_costings
15. tender_quotations
16. tender_approvals
17. tender_results
18. tender_activities

D. Jualan Rahmah
19. rahmah_programs
20. rahmah_products_per_program
21. rahmah_sales
22. rahmah_stock_movements
23. rahmah_costs
24. rahmah_beneficiaries

E. Control, KPI & Audit
25. kpi_targets
26. activity_logs
27. notifications
```

## 3. Core System Collections

### 3.1 users

PocketBase built-in auth collection with extra fields.

Fields:

```text
email
password
name
role
channel
branch_id
zone_id
phone
employee_id
is_active
avatar
last_login
created
updated
```

Role select:

```text
super_admin
admin
sales_route_user
tender_user
rahmah_user
management_viewer
```

Channel select:

```text
sales_route
tender
jualan_rahmah
all
```

### 3.2 branches

Fields:

```text
name
code
address
city
state
zone_id
phone
email
is_active
created
updated
```

### 3.3 zones

Fields:

```text
name
code
region
is_active
created
updated
```

### 3.4 products

Fields:

```text
code
name
category
description
unit
default_price
cost_price
supplier
min_stock
is_active
image
created
updated
```

Unit select:

```text
unit
kotak
pak
kg
liter
botol
tin
```

## 4. Sales Route Collections

### 4.1 outlets

Purpose: Simpan pelanggan tetap/outlet.

Fields:

```text
code
name
business_type
address
city
state
postcode
latitude
longitude
zone_id
branch_id
contact_person
contact_phone
contact_email
credit_limit
payment_terms
price_tier
route_code
visit_frequency
last_visit_date
status
notes
assigned_to
is_active
created
updated
```

### 4.2 sales_route_visits

Purpose: Rekod lawatan harian salesman.

Fields:

```text
outlet_id
user_id
visit_date
visit_time_in
visit_time_out
visit_type
visit_status
purpose
notes
order_taken
order_amount
collection_amount
outstanding_balance
photo
latitude
longitude
next_visit_date
created
updated
```

### 4.3 sales_route_sales_invoices

Purpose: Rekod invois jualan route.

Fields:

```text
visit_id
outlet_id
user_id
invoice_no
invoice_date
product_id
product_name
qty
unit
unit_price
discount_percent
discount_amount
gst_tax
total_amount
payment_type
payment_status
due_date
delivery_status
notes
created
updated
```

### 4.4 sales_route_collections

Purpose: Rekod kutipan bayaran.

Fields:

```text
outlet_id
user_id
invoice_id
collection_date
collection_type
amount
reference_no
bank
receipt_no
aging_days
notes
created
updated
```

### 4.5 sales_route_targets

Purpose: Sasaran bulanan salesman/cawangan.

Fields:

```text
user_id
branch_id
month
target_sales_amount
target_visit_count
target_new_outlet
target_collection
bonus_eligible
notes
created
updated
```

Do not manually input achieved fields. Achievement should be calculated from actual transactions.

### 4.6 sales_route_expenses

Purpose: Rekod belanja operasi salesman.

Fields:

```text
user_id
visit_id
expense_date
expense_type
amount
receipt_file
notes
approved_by
approval_status
created
updated
```

## 5. Tender Collections

### 5.1 clients

Purpose: Simpan pelanggan/agensi tender.

Fields:

```text
name
registration_no
address
city
state
category
sector
contact_person
contact_phone
contact_email
website
rating
is_active
notes
created
updated
```

### 5.2 tenders

Purpose: Rekod utama tender.

Fields:

```text
tender_no
title
client_id
client_name
category
source
reference_no
tender_date
closing_date
submission_date
location
duration_months
estimated_value
submitted_value
bond_required
bond_amount
bond_expiry
documents_status
costing_status
approval_status
submission_status
result
result_date
awarded_value
contract_no
contract_start
contract_end
margin_percent
margin_amount
pic_id
team_members
notes
status
created
updated
```

### 5.3 tender_documents

Purpose: Simpan dan semak dokumen tender.

Fields:

```text
tender_id
document_name
document_type
file
received_date
submitted_date
submitted
notes
created
updated
```

### 5.4 tender_costings

Purpose: Simpan costing item tender.

Fields:

```text
tender_id
item_name
category
quantity
unit
unit_cost
total_cost
selling_price
margin_per_item
supplier_name
supplier_quote_ref
notes
created
updated
```

### 5.5 tender_quotations

Purpose: Simpan versi quotation.

Fields:

```text
tender_id
version
total_amount
quotation_date
prepared_by
approved_by
status
file
notes
created
updated
```

### 5.6 tender_approvals

Purpose: Simpan aliran kelulusan tender.

Fields:

```text
tender_id
approver_id
approval_level
status
remark
approved_date
created
updated
```

### 5.7 tender_results

Purpose: Simpan keputusan tender.

Fields:

```text
tender_id
result
result_date
announced_value
our_ranking
winner_name
winner_amount
reason_lost
remarks
award_letter_file
created
updated
```

### 5.8 tender_activities

Purpose: Rekod aktiviti tender.

Fields:

```text
tender_id
user_id
activity_type
subject
description
activity_date
next_action
next_action_date
created
updated
```

## 6. Jualan Rahmah Collections

### 6.1 rahmah_programs

Purpose: Simpan program jualan Rahmah.

Fields:

```text
program_code
program_name
program_type
description
location
address
city
state
zone_id
branch_id
start_date
end_date
duration_days
operating_hours
target_visitors
budget_amount
pic_id
team_members
status
report_file
notes
is_active
photos
created
updated
```

Computed fields like total_revenue, total_cost, and gross_margin should be calculated from related records.

### 6.2 rahmah_products_per_program

Purpose: Simpan produk yang diperuntukkan kepada program.

Fields:

```text
program_id
product_id
product_name
allocated_qty
unit
normal_price
rahmah_price
discount_percent
total_allocated_value
total_rahmah_value
subsidy_amount
status
notes
created
updated
```

Computed fields like qty_sold and qty_remaining should be calculated from rahmah_sales.

### 6.3 rahmah_sales

Purpose: Rekod transaksi jualan Rahmah.

Fields:

```text
program_id
product_alloc_id
product_id
product_name
receipt_no
sale_date
qty
unit_price
total_amount
payment_method
customer_name
customer_phone
customer_ic
is_beneficiary
remarks
sold_by
created
updated
```

### 6.4 rahmah_stock_movements

Purpose: Rekod pergerakan stok program.

Fields:

```text
program_id
product_id
product_name
movement_type
qty
reference_no
source
destination
handled_by
notes
created
updated
```

### 6.5 rahmah_costs

Purpose: Rekod kos program.

Fields:

```text
program_id
cost_category
description
amount
vendor_name
receipt_file
paid_by
payment_status
payment_date
notes
created
updated
```

### 6.6 rahmah_beneficiaries

Purpose: Rekod penerima manfaat.

Fields:

```text
program_id
name
ic_no
phone
address
age
gender
category
benefit_received
value_received
feedback
created
updated
```

Note: IC and personal data must be protected with strict PocketBase API Rules.

## 7. Control, KPI & Audit Collections

### 7.1 kpi_targets

Purpose: Simpan sasaran bulanan/tahunan.

Fields:

```text
channel
branch_id
year
month
target_revenue
target_visit
target_new_outlet
target_tender_submission
target_tender_win_value
target_rahmah_program
target_rahmah_revenue
target_new_lead
notes
created
updated
```

Actual values should be calculated from real transactions, not manually entered.

### 7.2 activity_logs

Purpose: Simpan audit trail.

Fields:

```text
user_id
action
collection_name
record_id
old_value
new_value
ip_address
created
```

### 7.3 notifications

Purpose: Simpan alerts dan reminders.

Fields:

```text
user_id
type
title
message
channel_related
reference_id
is_read
read_at
created
updated
```

## 8. Advanced Collections — Not MVP

Do not build first:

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

## 9. Computed Field Rule

Do not manually input these fields:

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

These values must be calculated from related transaction records.

## 10. Collection Build Sequence

Build collections in this order:

1. users
2. zones
3. branches
4. products
5. outlets
6. sales_route_visits
7. sales_route_sales_invoices
8. sales_route_collections
9. sales_route_targets
10. sales_route_expenses
11. clients
12. tenders
13. tender_documents
14. tender_costings
15. tender_quotations
16. tender_approvals
17. tender_results
18. tender_activities
19. rahmah_programs
20. rahmah_products_per_program
21. rahmah_sales
22. rahmah_stock_movements
23. rahmah_costs
24. rahmah_beneficiaries
25. kpi_targets
26. activity_logs
27. notifications
