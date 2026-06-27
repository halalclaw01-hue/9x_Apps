# Admin & Report Pages

## Page 19: KPI Dashboard

**Route:** `/app/kpi`

**Viewable by:** All (management_viewer, admin, super)

**Cards:**
- Total Sales Route Revenue (month)
- Total Tender Win Value (month)
- Total Rahmah Revenue (month)
- Overall Revenue Target %

**Charts:**
- Revenue by Channel (bar chart)
- Monthly Trend (line chart)
- Tender Win/Loss Ratio (pie chart)

## Page 20: Activity Logs

**Route:** `/app/activity-logs`

**Viewable by:** management_viewer, admin, super_admin

**Table:** Timestamp, User, Action, Collection, Record ID, IP Address

## Page 21: Notifications

**Route:** `/app/notifications`

**Table:** Type, Title, Message, Channel, Read Status

**Actions:** Mark as read, Delete

## Page 22: Users (Admin)

**Route:** `/app/admin/users`

**Viewable by:** admin, super_admin

**Table:** Name, Email, Role, Channel, Branch, Active, Last Login

**Actions:** Create, Edit, Deactivate

**Form:**
- name, email, password (on create), role (select)
- channel (select), branch_id, zone_id
- phone, employee_id, is_active

## Page 23: Branches, Zones, Products (Admin)

**Route:** `/app/admin/settings`

**Viewable by:** admin, super_admin

**Tabs:**
- Branches: name, code, address, city, state, zone_id
- Zones: name, code, region
- Products: code, name, category, unit, default_price, cost_price, supplier
