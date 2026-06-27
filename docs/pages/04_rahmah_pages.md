# Jualan Rahmah Pages

## Page 14: Programs

**Route:** `/app/rahmah-programs`

**Table columns:** Code, Name, Type, Date, Location, Budget, PIC, Status

**Status badges:** Planning (yellow), Active (green), Completed (gray), Cancelled (red)

**Create form:**
- program_code, program_name, program_type (select)
- location, city, state, zone_id, branch_id
- start_date, end_date, duration_days
- target_visitors, budget_amount
- pic_id (assign), status

**Sub-tabs:**
- Products: rahmah_products_per_program
- Sales transactions: rahmah_sales (filter by program)
- Costs: rahmah_costs (filter by program)
- Beneficiaries: rahmah_beneficiaries (filter by program)
- Stock movements: rahmah_stock_movements

## Page 15: Program Products

**Route:** `/app/rahmah-products`

**Table:** Product, Allocated Qty, Normal Price, Rahmah Price, Discount %, Sold Qty

## Page 16: Rahmah Sales

**Route:** `/app/rahmah-sales`

**Table:** Receipt, Date, Product, Qty, Price, Total, Customer, Beneficiary

**Daily total:** Sum total_amount for current date

## Page 17: Rahmah Costs

**Route:** `/app/rahmah-costs`

**Table:** Category, Description, Amount, Vendor, Payment Status

## Page 18: Beneficiaries

**Route:** `/app/beneficiaries`

**Table:** Name, IC, Phone, Category, Benefit Received, Value
