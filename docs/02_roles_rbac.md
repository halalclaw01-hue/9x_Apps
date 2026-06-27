# 02_roles_rbac.md

# 9x_Apps — Roles, RBAC & Approval Rules

## Document Status

| Item | Value |
|---|---|
| Project | 9x_Apps |
| Document | 02_roles_rbac.md |
| Purpose | Official guideline for roles, RBAC, approval flow and access control |
| Database | PocketBase only |
| Frontend | Appsmith |
| Security Principle | RBAC must be enforced in PocketBase API Rules, not Appsmith |
| Version | v2.0 |
| Updated Scope | Includes approval flow, finance_user, branch scope, soft delete and team member collections |

---

# 1. Main RBAC Principle

In 9x_Apps, Appsmith is only the frontend interface.

Appsmith is used for:

- Forms
- Dashboards
- Reports
- Command Centre
- Admin screens
- Data display

Appsmith must not be treated as the main security layer.

The real access control must be enforced in PocketBase using:

- Auth collection
- User roles
- User channel
- Branch scope
- Zone scope
- Record ownership fields
- PocketBase API Rules
- Approval status
- Soft delete status

The correct concept is:

```text
Appsmith = UI / Dashboard / Form
PocketBase = Database / Auth / RBAC / API Rules
```

Every Appsmith request to PocketBase must carry the authenticated PocketBase token. PocketBase decides whether the user is allowed to read, create, update or delete the data.

---

# 2. Official Roles

The official roles for 9x_Apps are:

```text
super_admin
admin
finance_user
sales_route_user
tender_user
rahmah_user
management_viewer
```

Do not create extra roles in MVP unless they are approved in the truth source document.

---

# 3. Official Channels

The official channels are:

```text
sales_route
tender
jualan_rahmah
all
```

Use these exact values consistently.

Do not use mixed names such as:

```text
rahmah
jualan rahmah
jualan_rahman
JR
salesman
route_sales
```

Correct value for Jualan Rahmah is:

```text
jualan_rahmah
```

---

# 4. User Fields Required for RBAC

The PocketBase `users` collection must include these fields:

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
last_login
created
updated
```

Recommended additional fields:

```text
created_by
updated_by
notes
```

Important rule:

```text
is_active = true
```

Only active users should be allowed to access operational data.

---

# 5. Role Responsibilities

## 5.1 super_admin

Super Admin is the highest system authority.

Super Admin can:

- Manage all users
- Manage all roles
- Manage all branches
- Manage all zones
- Manage all products
- Read all data
- Create all data
- Update all data
- Hard delete selected test or duplicate data if needed
- Access all modules
- Access all reports
- Access all audit logs
- Override system setup when required

Super Admin should be limited to trusted senior management or system owner only.

---

## 5.2 admin

Admin manages daily operations across all channels.

Admin can:

- Read all operational data
- Update operational data
- Approve sales route expenses
- Confirm Closed Won sales prospect when Kanban is activated
- Reassign data from one user to another
- Monitor all branches
- Monitor all zones
- Monitor Sales Route, Tender and Jualan Rahmah
- Access Executive Command Centre
- Access reports
- Access audit logs
- Manage operational correction

Admin should not hard delete operational data unless explicitly allowed by Super Admin.

---

## 5.3 finance_user

Finance User is responsible for finance-related approval and review.

Finance User can:

- Review tender costing
- Review tender quotation
- Approve or reject finance-level tender approval
- View financial-related tender data
- View expenses where finance review is required
- View relevant reports
- Read financial summaries

Finance User should not:

- Approve as MD
- Manage all system users
- Delete operational records
- Override Super Admin settings
- Access unrelated operational edit screens unless allowed

Finance User is added because the Tender approval flow requires a Finance approval level.

---

## 5.4 sales_route_user

Sales Route User is usually a salesman or sales route staff.

Sales Route User can:

- View assigned outlets
- Create visit records
- Create sales invoice records
- Create collection records
- Submit expense claims
- View own targets
- View own performance
- Update own records if not approved, locked or soft deleted

Sales Route User cannot:

- View Tender module
- View Jualan Rahmah module
- View other salesman data unless assigned
- Approve own expense
- Delete operational data
- Edit approved records
- Access full Executive Command Centre unless allowed

---

## 5.5 tender_user

Tender User manages tender activities.

Tender User can:

- Create tender records
- Update tender records where they are PIC
- Update tender records where they are listed in `tender_team_members`
- Upload tender documents
- Create tender activities
- Prepare costing if assigned
- Prepare quotation if assigned
- Submit tender for approval

Tender User cannot:

- Approve own tender as HOD, Finance or MD
- Access Sales Route data
- Access Jualan Rahmah data
- Edit tender records where they are not PIC or team member
- Delete tender records
- Bypass approval flow

---

## 5.6 rahmah_user

Rahmah User manages Jualan Rahmah program activities.

Rahmah User can:

- View Rahmah program where they are PIC
- View Rahmah program where they are listed in `rahmah_team_members`
- Record Rahmah sales
- Record stock movement if assigned
- Record program cost if assigned
- Record beneficiary data if allowed
- Upload program report or photos if allowed

Rahmah User cannot:

- Access Tender module
- Access Sales Route module
- Edit Rahmah programs where they are not PIC or team member
- Delete program records
- Approve large budget unless future approval flow is enabled

For MVP, Rahmah program approval is auto-approved unless later changed.

---

## 5.7 management_viewer

Management Viewer is a read-only role for management.

Management Viewer can:

- Read all operational data
- View all dashboards
- View all reports
- View Executive Command Centre
- Drill down into Sales Route, Tender and Jualan Rahmah records
- View KPI performance
- View branch and zone performance

Management Viewer cannot:

- Create data
- Update data
- Delete data
- Approve data
- Reassign data
- Manage users
- Change system settings

Decision:

```text
management_viewer can see all data in read-only mode.
```

This is chosen because management needs full visibility to make decisions.

Optional future restriction:

Sensitive personal data such as IC number in beneficiary records can be masked in Appsmith UI, but core RBAC remains read-only.

---

# 6. Branch and Zone Scope

## 6.1 Default Branch Scope

Default rule:

```text
Normal users can only access data in their own branch.
```

The user's branch is determined by:

```text
users.branch_id
```

Most operational collections must include:

```text
branch_id
```

This applies especially to:

```text
outlets
sales_route_visits
sales_route_sales_invoices
sales_route_collections
sales_route_expenses
sales_route_targets
tenders
rahmah_programs
kpi_targets
```

---

## 6.2 Zone Scope

Zone scope is used for geographical or operational grouping.

The user's zone is determined by:

```text
users.zone_id
```

Collections that should include `zone_id`:

```text
users
branches
outlets
rahmah_programs
kpi_targets
```

Zone can be used for dashboard filter and branch grouping.

---

## 6.3 Admin Branch Access

Admin and Super Admin can access all branches and all zones.

```text
super_admin = all branches
admin = all branches
```

---

## 6.4 Temporary Assignment Decision

For MVP, do not build temporary assignment collection.

Do not create:

```text
assignments_temp
```

Reason:

- It adds complexity
- It makes API Rules harder
- It makes testing slower
- Admin can already reassign data manually

MVP decision:

```text
If a user is on leave, admin will reassign outlet, tender or program manually.
```

Future option:

```text
assignments_temp can be added later if business operations require temporary coverage.
```

---

# 7. Ownership Fields by Module

Every operational record must have clear ownership.

## 7.1 Sales Route Ownership

Main ownership fields:

```text
assigned_to
user_id
branch_id
zone_id
created_by
```

Examples:

| Collection | Ownership Field |
|---|---|
| outlets | assigned_to |
| sales_route_visits | user_id |
| sales_route_sales_invoices | user_id |
| sales_route_collections | user_id |
| sales_route_expenses | user_id |
| sales_route_targets | user_id |

Sales Route User should only access records owned by them or assigned to them, unless admin/super_admin.

---

## 7.2 Tender Ownership

Main ownership fields:

```text
pic_id
branch_id
created_by
```

Team access must not be stored as JSON array for RBAC.

Use separate collection:

```text
tender_team_members
```

Tender User can access a tender if:

```text
pic_id = auth.id
```

or if the user exists in:

```text
tender_team_members
```

for the same tender.

---

## 7.3 Jualan Rahmah Ownership

Main ownership fields:

```text
pic_id
sold_by
branch_id
zone_id
created_by
```

Team access must not be stored as JSON array for RBAC.

Use separate collection:

```text
rahmah_team_members
```

Rahmah User can access a program if:

```text
pic_id = auth.id
```

or if the user exists in:

```text
rahmah_team_members
```

for the same program.

Rahmah sales can also be restricted by:

```text
sold_by = auth.id
```

for ordinary Rahmah users.

---

# 8. Team Member Collections

## 8.1 Why Separate Team Member Collections Are Required

PocketBase API Rules are more reliable with relation-based access control.

Do not use JSON array such as:

```text
team_members: ["user_id_1", "user_id_2"]
```

as the main access control method.

Use relation collections instead.

Reason:

- Easier to query
- Easier to enforce in PocketBase API Rules
- Better audit trail
- Better team member management
- Safer than Appsmith-side filtering

---

## 8.2 tender_team_members

Purpose:

To link users to tender records as team members.

Required fields:

```text
id
tender_id relation -> tenders
user_id relation -> users
member_role select
created
updated
```

Suggested `member_role` values:

```text
preparer
costing
document
reviewer
viewer
```

Access meaning:

| member_role | Meaning |
|---|---|
| preparer | Can help prepare tender |
| costing | Can help prepare costing |
| document | Can upload or manage documents |
| reviewer | Can review tender data |
| viewer | Can view tender only |

---

## 8.3 rahmah_team_members

Purpose:

To link users to Rahmah program records as team members.

Required fields:

```text
id
program_id relation -> rahmah_programs
user_id relation -> users
member_role select
created
updated
```

Suggested `member_role` values:

```text
pic_assistant
cashier
stock_handler
cost_handler
viewer
```

Access meaning:

| member_role | Meaning |
|---|---|
| pic_assistant | Assist program PIC |
| cashier | Can record Rahmah sales |
| stock_handler | Can update stock movement |
| cost_handler | Can record program cost |
| viewer | Can view program only |

---

# 9. MVP Collections After RBAC Update

Because team member access must use relation collections, MVP collections increase from 27 to 29.

Additional collections:

```text
tender_team_members
rahmah_team_members
```

Updated MVP total:

```text
29 collections
```

---

# 10. Approval Flow

## 10.1 Tender Approval Flow

Tender approval uses 3 levels:

```text
Level 1: HOD/Admin
Level 2: Finance
Level 3: MD/Super Admin
```

Recommended role mapping:

| Approval Level | Allowed Role |
|---|---|
| HOD | admin |
| Finance | finance_user |
| MD | super_admin |

Tender User can submit for approval but cannot approve their own tender.

Tender approval should use the existing collection:

```text
tender_approvals
```

Required fields:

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

Suggested `approval_level` values:

```text
HOD
Finance
MD
```

Suggested `status` values:

```text
pending
approved
rejected
returned
```

---

## 10.2 Tender Approval Status Flow

Recommended flow:

```text
draft
↓
pending_hod
↓
pending_finance
↓
pending_md
↓
approved
```

Rejection can happen at any level:

```text
rejected
```

Returned for correction can happen at any level:

```text
returned
```

A tender should not proceed to submission unless:

```text
approval_status = approved
```

---

## 10.3 Tender User Restriction

Tender User can:

```text
create tender
update own tender while draft or returned
submit tender for approval
```

Tender User cannot:

```text
approve own tender
skip approval level
change approved tender without admin permission
submit unapproved tender as final
```

---

## 10.4 Expense Approval Flow

Sales Route expenses use a simple approval flow.

Flow:

```text
sales_route_user submits expense
↓
admin reviews
↓
admin approves or rejects
```

Collection:

```text
sales_route_expenses
```

Required approval fields:

```text
approval_status
approved_by
approved_at
rejection_reason
```

Suggested `approval_status` values:

```text
pending
approved
rejected
```

Sales Route User cannot approve their own expense.

---

## 10.5 Rahmah Approval Flow

For MVP:

```text
Rahmah program is auto-approved.
```

Reason:

- Keep MVP simple
- Avoid too many approval levels
- Allow program tracking to start quickly

Future option:

Rahmah program with large budget can use approval flow later.

Possible future rule:

```text
If budget_amount > approved_threshold, require admin approval.
```

Do not build this in MVP unless approved later.

---

# 11. Kanban Move Rules

Kanban is not part of MVP core.

Kanban is an advanced feature and should be added only after:

```text
Sales Route core works
Tender core works
Rahmah core works
RBAC is tested
Command Centre works
```

When Kanban is added, use these rules.

## 11.1 Sales Route Kanban Stages

Suggested stages:

```text
Prospect
Qualified
Demo Scheduled
Negotiation
Closed Won
Closed Lost
```

## 11.2 Move Rules

| Stage Movement | Allowed User |
|---|---|
| Prospect → Qualified | sales_route_user |
| Qualified → Demo Scheduled | sales_route_user |
| Demo Scheduled → Negotiation | sales_route_user |
| Negotiation → Closed Won | admin confirmation required |
| Any Stage → Closed Lost | sales_route_user, but reason_lost required |

## 11.3 Closed Won Rule

Closed Won is critical because it may create or confirm a real outlet/customer.

Therefore:

```text
Closed Won must be confirmed by admin.
```

Salesman can request Closed Won, but admin confirms.

## 11.4 Closed Lost Rule

Closed Lost can be marked by salesman but must include:

```text
reason_lost
lost_remark
closed_lost_date
```

---

# 12. Soft Delete and Hard Delete Policy

## 12.1 Main Decision

Use soft delete for all operational data.

Do not use normal hard delete for operational records.

Soft delete means the record is not removed from database. It is only marked as deleted.

Required fields:

```text
is_deleted boolean default false
deleted_at datetime optional
deleted_by relation -> users optional
delete_reason text optional
```

---

## 12.2 Collections That Must Use Soft Delete

Soft delete should be added to all important operational collections, including:

```text
outlets
sales_route_visits
sales_route_sales_invoices
sales_route_collections
sales_route_expenses
clients
tenders
tender_documents
tender_costings
tender_quotations
tender_approvals
tender_results
tender_activities
tender_team_members
rahmah_programs
rahmah_products_per_program
rahmah_sales
rahmah_stock_movements
rahmah_costs
rahmah_beneficiaries
rahmah_team_members
kpi_targets
notifications
```

Audit logs should generally not be deleted.

---

## 12.3 API Rule for Soft Delete

Normal list/view queries should only return:

```text
is_deleted = false
```

Deleted records should only be visible to:

```text
admin
super_admin
```

in a special deleted records or recycle bin page.

---

## 12.4 Hard Delete Rule

Hard delete is only allowed for:

```text
super_admin
```

and only for:

```text
duplicate master data
test data before live
wrongly created setup data
```

Hard delete should not be used for:

```text
invoice
collection
tender
approval
quotation
Rahmah sales
stock movement
expense
audit log
```

After live operation starts, hard delete should be avoided unless backup is available.

---

# 13. Read, Create, Update, Delete Guidelines by Role

## 13.1 super_admin

| Action | Permission |
|---|---|
| Read | All |
| Create | All |
| Update | All |
| Soft Delete | All |
| Hard Delete | Selected records only |
| Approve | MD level and override |
| Manage Users | Yes |

---

## 13.2 admin

| Action | Permission |
|---|---|
| Read | All operational data |
| Create | Operational/admin data |
| Update | Operational data |
| Soft Delete | Allowed with reason |
| Hard Delete | No |
| Approve | HOD, expense approval, admin confirmation |
| Manage Users | Limited or as configured |

---

## 13.3 finance_user

| Action | Permission |
|---|---|
| Read | Finance/tender-related data |
| Create | Finance approval records |
| Update | Finance approval status |
| Soft Delete | No, unless allowed |
| Hard Delete | No |
| Approve | Finance level only |
| Manage Users | No |

---

## 13.4 sales_route_user

| Action | Permission |
|---|---|
| Read | Own/assigned Sales Route data |
| Create | Own visits, invoices, collections, expenses |
| Update | Own draft/unapproved records |
| Soft Delete | Request only or own draft if allowed |
| Hard Delete | No |
| Approve | No |
| Manage Users | No |

---

## 13.5 tender_user

| Action | Permission |
|---|---|
| Read | Own/team tender data |
| Create | Tender records |
| Update | Own/team tender records if draft/returned |
| Soft Delete | Request only or own draft if allowed |
| Hard Delete | No |
| Approve | No |
| Manage Users | No |

---

## 13.6 rahmah_user

| Action | Permission |
|---|---|
| Read | Own/team Rahmah data |
| Create | Program/sales/stock/cost records if assigned |
| Update | Own/team records if not locked |
| Soft Delete | Request only or own draft if allowed |
| Hard Delete | No |
| Approve | No in MVP |
| Manage Users | No |

---

## 13.7 management_viewer

| Action | Permission |
|---|---|
| Read | All data |
| Create | No |
| Update | No |
| Soft Delete | No |
| Hard Delete | No |
| Approve | No |
| Manage Users | No |

---

# 14. Data Locking Rules

Some records should become locked after certain stages.

## 14.1 Sales Route

Recommended locking:

```text
invoice becomes locked after payment_status = paid
collection becomes locked after admin verification
expense becomes locked after approval_status = approved
```

## 14.2 Tender

Recommended locking:

```text
tender becomes restricted after approval_status = approved
quotation becomes locked after status = submitted or approved
approval records cannot be edited after approved/rejected except by super_admin
```

## 14.3 Jualan Rahmah

Recommended locking:

```text
program becomes locked after status = completed
rahmah sales should not be edited after program completed
stock movement should not be edited after program completed
costs should not be edited after program completed unless admin allows correction
```

---

# 15. Activity Log Requirement

Important actions must be recorded in:

```text
activity_logs
```

Actions that should be logged:

```text
login
logout
create
update
soft_delete
restore
approve
reject
return
submit_for_approval
status_change
reassign
confirm_closed_won
mark_closed_lost
```

The activity log should include:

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

Do not allow ordinary users to edit activity logs.

---

# 16. Notification Rules

Notifications should be created for important events.

Examples:

## Tender

```text
tender submitted for HOD approval
tender returned for correction
tender approved by Finance
tender pending MD approval
tender rejected
tender closing soon
```

## Sales Route

```text
expense submitted
expense approved
expense rejected
collection overdue
target below achievement
outlet not visited
```

## Jualan Rahmah

```text
program starting soon
stock below minimum
program completed
cost recorded
sales target achieved
```

---

# 17. PocketBase API Rule Concepts

The exact PocketBase syntax can be written during implementation.

This document defines the logic, not the final code syntax.

## 17.1 General Auth Rule

Only authenticated and active users can access protected data.

Concept:

```text
auth.id != ""
AND auth.is_active = true
```

## 17.2 Admin Rule

Admin-level users:

```text
auth.role = "super_admin"
OR auth.role = "admin"
```

## 17.3 Finance Rule

Finance user:

```text
auth.role = "finance_user"
```

## 17.4 Sales Route Ownership Rule

Sales route user can access own records:

```text
auth.role = "sales_route_user"
AND user_id = auth.id
AND branch_id = auth.branch_id
AND is_deleted = false
```

For outlets:

```text
auth.role = "sales_route_user"
AND assigned_to = auth.id
AND branch_id = auth.branch_id
AND is_deleted = false
```

## 17.5 Tender PIC Rule

Tender user can access tender if PIC:

```text
auth.role = "tender_user"
AND pic_id = auth.id
AND branch_id = auth.branch_id
AND is_deleted = false
```

## 17.6 Tender Team Member Rule

Tender user can access tender if they are listed in:

```text
tender_team_members
```

for the same tender.

Do not rely on JSON array for this rule.

## 17.7 Rahmah PIC Rule

Rahmah user can access program if PIC:

```text
auth.role = "rahmah_user"
AND pic_id = auth.id
AND branch_id = auth.branch_id
AND is_deleted = false
```

## 17.8 Rahmah Team Member Rule

Rahmah user can access Rahmah program if they are listed in:

```text
rahmah_team_members
```

for the same program.

Do not rely on JSON array for this rule.

## 17.9 Management Viewer Rule

Management viewer can read all data:

```text
auth.role = "management_viewer"
AND is_deleted = false
```

Management viewer cannot create, update or delete.

## 17.10 Soft Deleted Records

Normal users should not see soft deleted records.

Admin and Super Admin can see deleted records in special admin pages only.

---

# 18. RBAC Testing Checklist

Every phase must be tested using dummy users.

## 18.1 Dummy Users Required

Create at least one user for each role:

```text
super_admin
admin
finance_user
sales_route_user
tender_user
rahmah_user
management_viewer
```

## 18.2 Sales Route Test

Test:

```text
sales_route_user can see own outlet
sales_route_user cannot see other salesman outlet
sales_route_user can create visit
sales_route_user cannot access tender
sales_route_user cannot access rahmah
sales_route_user cannot approve own expense
admin can approve expense
```

## 18.3 Tender Test

Test:

```text
tender_user can see tender where pic_id = auth.id
tender_user can see tender if in tender_team_members
tender_user cannot see unrelated tender
tender_user can submit for approval
tender_user cannot approve own tender
admin can approve HOD level
finance_user can approve Finance level
super_admin can approve MD level
```

## 18.4 Rahmah Test

Test:

```text
rahmah_user can see program where pic_id = auth.id
rahmah_user can see program if in rahmah_team_members
rahmah_user cannot see unrelated program
rahmah_user can record own sales if assigned
rahmah_user cannot access tender
rahmah_user cannot access sales route
```

## 18.5 Management Viewer Test

Test:

```text
management_viewer can read all dashboards
management_viewer can read reports
management_viewer can drill down into data
management_viewer cannot create records
management_viewer cannot update records
management_viewer cannot delete records
management_viewer cannot approve records
```

## 18.6 Soft Delete Test

Test:

```text
normal user cannot hard delete
normal user cannot see is_deleted = true records
admin can soft delete with reason
admin can view deleted records in recycle bin
super_admin can restore soft deleted records
hard delete is restricted to super_admin
```

---

# 19. MVP Decisions Summary

The approved RBAC decisions for MVP are:

```text
1. RBAC is enforced in PocketBase API Rules, not Appsmith.
2. Official roles include finance_user.
3. Official channels are sales_route, tender, jualan_rahmah and all.
4. Tender approval uses 3 levels: HOD/Admin → Finance → MD/Super Admin.
5. Expenses use simple admin approval.
6. Rahmah program is auto-approved in MVP.
7. Normal users are limited to their own branch.
8. Admin and Super Admin can access all branches.
9. Temporary assignment is not included in MVP.
10. Admin can reassign records during staff leave or coverage cases.
11. Kanban is not MVP core.
12. When Kanban is added, Closed Won requires admin confirmation.
13. Management Viewer can see all data in read-only mode.
14. Soft delete is required for operational data.
15. Hard delete is restricted to Super Admin and should be avoided after live.
16. Do not use JSON array for team member RBAC.
17. Use tender_team_members and rahmah_team_members collections.
18. MVP collection count becomes 29 after adding team member collections.
```

---

# 20. Final Rule

Any future prompt, Appsmith build, PocketBase schema, API Rule or UI decision must follow this file.

Do not contradict this document unless the truth source is updated first.

Main principle:

```text
PocketBase is the database, auth system and RBAC source.
Appsmith is only the UI.
Security must be enforced at PocketBase level.
```
