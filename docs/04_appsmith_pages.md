# 04_appsmith_pages.md

## 1. Purpose

Fail ini menerangkan struktur page Appsmith rasmi untuk 9x_Apps.

Appsmith digunakan sebagai UI sahaja. Semua data datang daripada PocketBase API. Semua RBAC dan data filtering mesti dibuat oleh PocketBase API Rules.

## 2. Appsmith Principle

```text
Appsmith = paparan kosong / form / dashboard / report
PocketBase = database / auth / RBAC / data filter
```

Appsmith tidak boleh menjadi pusat RBAC utama.

## 3. Main Page Structure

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

## 4. Login Page

### 01_Login

Purpose:

- User login through Appsmith.
- Appsmith sends email and password to PocketBase Auth API.
- PocketBase returns token.
- Token is used for all subsequent API calls.

Main fields:

```text
email
password
login_button
login_error_message
```

After login:

- super_admin -> Command Centre
- admin -> Command Centre
- management_viewer -> Command Centre read-only
- sales_route_user -> Sales Route Dashboard
- tender_user -> Tender Dashboard
- rahmah_user -> Rahmah Dashboard

## 5. Command Centre Pages

### 02_Command_Centre

Purpose:

Show one-glance performance of all 3 channels.

Widgets:

```text
Total Revenue All Channels
Sales Route Revenue
Tender Submitted Value
Tender Awarded Value
Jualan Rahmah Revenue
Monthly Target vs Actual
9x Progress Indicator
Channel Contribution Percentage
Critical Alerts
Pending Actions
Top Performers
Weak Areas
```

Access:

- super_admin
- admin
- management_viewer read-only

### 03_KPI_Targets

Purpose:

Create and manage KPI targets.

Collections used:

```text
kpi_targets
branches
zones
users
```

Access:

- super_admin full
- admin create/update
- management_viewer read-only

### 04_Reports

Purpose:

View and export reports.

Reports:

```text
Sales Route Report
Tender Report
Jualan Rahmah Report
Monthly KPI Report
Branch Performance Report
Zone Performance Report
9x Sales Progress Report
```

Access:

- super_admin
- admin
- management_viewer read-only

## 6. Sales Route Pages

### 10_Sales_Route_Dashboard

Purpose:

Show sales route performance.

Widgets:

```text
Today Sales
Today Visits
Today Collection
Monthly Target
Target Achievement Percentage
Outlet Not Visited
Overdue Collection
Top Products
Top Outlets
```

Access:

- sales_route_user sees own data
- admin sees all data
- super_admin sees all data

### 11_Outlet_List

Purpose:

List outlets.

Collection:

```text
outlets
```

Main columns:

```text
code
name
business_type
city
state
route_code
assigned_to
last_visit_date
status
```

### 12_Outlet_Form

Purpose:

Create/update outlet.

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
status
assigned_to
notes
is_active
```

### 13_Visit_Form

Purpose:

Record daily visit.

Collection:

```text
sales_route_visits
```

Fields:

```text
outlet_id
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
```

### 14_Sales_Invoice_Form

Purpose:

Record sales invoice.

Collection:

```text
sales_route_sales_invoices
```

Fields:

```text
visit_id
outlet_id
invoice_no
invoice_date
product_id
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
```

### 15_Collection_Form

Purpose:

Record payment collection.

Collection:

```text
sales_route_collections
```

Fields:

```text
outlet_id
invoice_id
collection_date
collection_type
amount
reference_no
bank
receipt_no
aging_days
notes
```

### 16_Expense_Form

Purpose:

Record salesman operating expenses.

Collection:

```text
sales_route_expenses
```

Fields:

```text
visit_id
expense_date
expense_type
amount
receipt_file
notes
approval_status
```

### 17_Sales_Target

Purpose:

View and manage sales targets.

Collection:

```text
sales_route_targets
```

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
```

## 7. Tender Pages

### 20_Tender_Dashboard

Purpose:

Show tender performance.

Widgets:

```text
Active Tenders
Closing Soon
Pending Approval
Submitted Value
Awarded Value
Win Rate
Loss Rate
Tender By Status
Tender By Client
```

### 21_Client_List

Purpose:

List tender clients/agencies.

Collection:

```text
clients
```

### 22_Client_Form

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
```

### 23_Tender_Register

Purpose:

Register tender.

Collection:

```text
tenders
```

Fields:

```text
tender_no
title
client_id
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
pic_id
team_members
notes
status
```

### 24_Document_Checklist

Collection:

```text
tender_documents
```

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
```

### 25_Costing_Form

Collection:

```text
tender_costings
```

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
```

### 26_Quotation_Form

Collection:

```text
tender_quotations
```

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
```

### 27_Approval_Form

Collection:

```text
tender_approvals
```

Fields:

```text
tender_id
approver_id
approval_level
status
remark
approved_date
```

### 28_Result_Form

Collection:

```text
tender_results
```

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
```

### 29_Tender_Activity

Collection:

```text
tender_activities
```

Fields:

```text
tender_id
activity_type
subject
description
activity_date
next_action
next_action_date
```

## 8. Jualan Rahmah Pages

### 30_Rahmah_Dashboard

Purpose:

Show Jualan Rahmah performance.

Widgets:

```text
Active Programs
Total Rahmah Sales
Total Cost
Gross Margin
Stock Remaining
Beneficiaries Count
Programs By State
Top Products
```

### 31_Program_List

Collection:

```text
rahmah_programs
```

### 32_Program_Form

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
```

### 33_Product_Allocation

Collection:

```text
rahmah_products_per_program
```

Fields:

```text
program_id
product_id
allocated_qty
unit
normal_price
rahmah_price
discount_percent
status
notes
```

### 34_Rahmah_Sales_Form

Collection:

```text
rahmah_sales
```

Fields:

```text
program_id
product_alloc_id
product_id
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
```

### 35_Stock_Movement

Collection:

```text
rahmah_stock_movements
```

Fields:

```text
program_id
product_id
movement_type
qty
reference_no
source
destination
handled_by
notes
```

### 36_Cost_Form

Collection:

```text
rahmah_costs
```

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
```

### 37_Beneficiary_Form

Collection:

```text
rahmah_beneficiaries
```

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
```

## 9. Admin Pages

### 90_User_Management

Purpose:

Manage users.

Collection:

```text
users
```

Fields:

```text
name
email
role
channel
branch_id
zone_id
phone
employee_id
is_active
avatar
```

Access:

- super_admin full
- admin limited if allowed

### 91_Notifications

Purpose:

View alerts and reminders.

Collection:

```text
notifications
```

### 92_Audit_Log

Purpose:

View activity logs.

Collection:

```text
activity_logs
```

Access:

- super_admin
- admin

## 10. Appsmith API Rules

For every API call:

- Include PocketBase auth token.
- Do not expose raw admin token.
- Do not hardcode role filtering only in Appsmith.
- Allow PocketBase API Rules to block unauthorized data.
- Show error message if PocketBase rejects request.

## 11. Page Build Sequence

Build pages in this order:

1. 01_Login
2. 90_User_Management
3. 10_Sales_Route_Dashboard
4. 11_Outlet_List
5. 12_Outlet_Form
6. 13_Visit_Form
7. 14_Sales_Invoice_Form
8. 15_Collection_Form
9. 20_Tender_Dashboard
10. 23_Tender_Register
11. 24_Document_Checklist
12. 25_Costing_Form
13. 26_Quotation_Form
14. 27_Approval_Form
15. 28_Result_Form
16. 30_Rahmah_Dashboard
17. 32_Program_Form
18. 33_Product_Allocation
19. 34_Rahmah_Sales_Form
20. 35_Stock_Movement
21. 36_Cost_Form
22. 37_Beneficiary_Form
23. 02_Command_Centre
24. 03_KPI_Targets
25. 04_Reports
26. 91_Notifications
27. 92_Audit_Log

## 12. Appsmith Non-Negotiable Rules

1. Appsmith is UI only.
2. All data must come from PocketBase.
3. All access control must be enforced by PocketBase.
4. Every form field name should match PocketBase field name.
5. Do not manually input computed fields.
6. Do not build Kanban pages in MVP.
7. Do not expose admin secrets in Appsmith frontend.
8. Always test with multiple user roles.
