# Sales Route Pages

## Page 3: Outlets

**Route:** `/app/outlets`

**Table columns:** Code, Name, Business Type, City, Route Code, Status, Last Visit, Assigned To

**Actions:** Create, Edit, View, Soft Delete

**Filter:** By branch_id, by assigned_to

**Form fields:**
- code, name, business_type (select), address, city, state
- zone_id (relation), branch_id (relation)
- contact_person, contact_phone, contact_email
- credit_limit, payment_terms, price_tier
- route_code, visit_frequency, status (select)
- assigned_to (relation to users with role=sales_route_user)

## Page 4: Visits

**Route:** `/app/visits`

**Table columns:** Outlet, Date, Time, Type, Status, Order Taken, Amount, Collection

**Actions:** Create, Edit, View

**Create form:**
- outlet_id (relation), visit_date, visit_time_in, visit_time_out
- visit_type (select: Regular, Follow-up, Collection, New Outlet)
- visit_status (select: Planned, Completed, Cancelled, Rescheduled)
- purpose (textarea), notes (textarea)
- order_taken (switch), order_amount, collection_amount
- latitude, longitude (optional GPS)
- next_visit_date

## Page 5: Invoices

**Route:** `/app/invoices`

**Table columns:** Invoice No, Date, Outlet, Product, Qty, Unit Price, Total, Payment Status

**Actions:** Create, Edit, View, Print

**Create form:**
- Select visit → auto-fill outlet & user
- invoice_no (auto-generated or manual), invoice_date
- product_id (relation), qty, unit_price
- discount_percent, discount_amount
- payment_type, payment_status, due_date

## Page 6: Collections

**Route:** `/app/collections`

**Table columns:** Date, Outlet, Amount, Type, Receipt No, Aging Days

**Actions:** Create, View

**Create form:**
- Select invoice → auto-fill outlet & amount
- collection_date, collection_type (Cash/Cheque/Transfer)
- amount, reference_no, receipt_no

## Page 7: Expenses

**Route:** `/app/expenses`

**Table columns:** Date, Type, Amount, Status, Approved By

**Actions:** Create, View (admin can approve)

**Create form:**
- expense_type (select: Travel, Meal, Toll, Parking, Supplies, Others)
- amount, receipt_file (upload), notes
- approval_status (auto: Pending)

## Page 8: Targets

**Route:** `/app/targets`

**Table columns:** Month, Salesman, Target Sales, Target Visits, Actual (calc)

**Actions:** Admin/Super can create/update

**Form:** user_id, month, target_sales_amount, target_visit_count, target_new_outlet
