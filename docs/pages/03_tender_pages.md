# Tender Pages

## Page 9: Clients

**Route:** `/app/tender-clients`

**Table columns:** Name, Registration No, Category, Sector, City, Contact

**Actions:** Create, Edit, View, Soft Delete

## Page 10: Tenders

**Route:** `/app/tenders`

**Table columns:** Tender No, Title, Client, Est Value, Sub Value, Status, PIC, Submission Date

**Actions:** Create, Edit, View, Soft Delete

**Status badges:** Open (blue), Submitted (yellow), Awarded/Win (green), Lost (red), Cancelled (gray)

**Create form:**
- tender_no, title, client_id (relation)
- estimated_value, submitted_value
- category (select), source (E-Perolehan/Direct/Open)
- submission_date, status
- pic_id (assign to user)

**Sub-pages (related tabs):**
- Documents tab: list of tender_documents
- Costings tab: list of tender_costings
- Approvals tab: list of tender_approvals
- Activities tab: list of tender_activities
- Results tab: tender_results

## Page 11: Tender Documents

**Route:** `/app/tender-documents`

**Table:** Document Name, Type, Received, Submitted, Due Date

## Page 12: Tender Costings

**Route:** `/app/tender-costings`

**Table:** Item, Qty, Unit Cost, Total Cost, Selling Price, Margin

**Calculate row:** Total margin, margin %

## Page 13: Tender Results

**Route:** `/app/tender-results`

**Table:** Tender, Result, Date, Value, Winner, Ranking

**Input for Win:** announced_value, contract_start, contract_end
**Input for Lost:** winner_name, winner_amount, reason
