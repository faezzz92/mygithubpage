# Invoice Manager POC Plan

## 1. Project Goal

Create a simple browser-based invoice manager with 3 main pages:

1. **Dashboard**
   - Shows summary of uploaded invoice data.
   - Shows recent upload history.
   - Shows basic invoice stats.

2. **Uploads**
   - User can upload an Excel file containing invoice rows.
   - System parses the Excel file.
   - User can see upload history.
   - User can edit upload metadata/status.
   - User can delete an upload.
   - Deleting an upload also deletes invoices imported from that upload.

3. **Invoices**
   - User can see all imported invoices.
   - User can search/filter invoices.
   - User can edit invoice fields.
   - User can delete invoices.
   - User can update invoice status.

This is a **POC only**, so there will be:

- No backend.
- No authentication.
- No database server.
- No real file storage.
- Data persists in browser using Zustand persist/localStorage.
- Excel file itself does not need to be stored permanently.
- Only parsed invoice rows and upload metadata are stored.

---

## 2. Tech Stack

Use:

```txt
React
Vite
TypeScript
Tailwind CSS
shadcn/ui
Zustand
xlsx
lucide-react
```

Optional but useful:

```txt
react-router-dom
date-fns
```

Purpose:

| Package | Purpose |
|---|---|
| React | Main UI |
| Vite | Fast dev/build |
| TypeScript | Safer invoice/upload models |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Zustand | Global state management |
| Zustand persist | Save data to localStorage |
| xlsx | Parse Excel files |
| lucide-react | Icons |
| react-router-dom | Sidebar navigation |
| date-fns | Date formatting |

---

## 3. Suggested App Pages

### Page 1: Dashboard

Route:

```txt
/dashboard
```

Dashboard should show:

#### Summary Cards

Cards:

```txt
Total Invoices
Total Uploads
Paid Invoices
Unpaid Invoices
Total Invoice Amount
```

Example layout:

```txt
[Total Invoices] [Total Uploads] [Paid] [Unpaid] [Total Amount]
```

#### Recent Uploads

Show latest 5 uploads.

Columns:

```txt
File Name
Upload Date
Status
Invoice Count
Actions
```

#### Recent Invoices

Show latest 5 invoices.

Columns:

```txt
Invoice No
Customer
Date
Amount
Status
```

Dashboard should not do heavy editing. It is only a quick overview.

---

### Page 2: Uploads

Route:

```txt
/uploads
```

This page is where the main upload workflow happens.

#### Upload Section

A card with:

```txt
Upload Excel File
Drag and drop area
Browse button
Accepted: .xlsx, .xls
```

After user selects file:

1. Read file using `FileReader`.
2. Parse with `xlsx`.
3. Read first sheet only.
4. Convert rows to JSON.
5. Normalize column names.
6. Validate each row.
7. Create one `UploadRecord`.
8. Create many `InvoiceRecord`.
9. Save to Zustand store.

#### Upload History Table

Columns:

```txt
Checkbox
File Name
Uploaded At
Status
Total Rows
Valid Rows
Invalid Rows
Actions
```

Actions:

```txt
View Details
Edit Status
Delete
```

#### Upload Status Options

Use simple upload status:

```ts
type UploadStatus =
  | "pending"
  | "imported"
  | "has_errors"
  | "archived";
```

Status meaning:

| Status | Meaning |
|---|---|
| pending | File was uploaded but not finalized |
| imported | Invoice rows imported successfully |
| has_errors | Some rows failed validation |
| archived | Upload hidden/kept for record |

For POC, import can happen immediately after file upload. So most uploads will be either `imported` or `has_errors`.

---

### Page 3: Invoices

Route:

```txt
/invoices
```

This page shows all invoices imported from all Excel uploads.

#### Invoice Table Columns

```txt
Checkbox
Invoice No
Customer Name
Invoice Date
Due Date
Amount
Currency
Status
Source Upload
Actions
```

#### Invoice Actions

Each row should have a dropdown menu:

```txt
Edit
Delete
Mark as Paid
Mark as Unpaid
Mark as Cancelled
```

#### Invoice Status Options

Use:

```ts
type InvoiceStatus =
  | "unpaid"
  | "paid"
  | "overdue"
  | "cancelled";
```

#### Filters

Keep filters simple:

```txt
Search by invoice no / customer name
Filter by status
Filter by upload file
```

Optional for POC:

```txt
Date range filter
Amount range filter
```

---

## 4. Excel Format

For the POC, support this expected Excel format:

| Column | Required | Example |
|---|---:|---|
| invoice_no | Yes | INV-001 |
| customer_name | Yes | ABC Sdn Bhd |
| invoice_date | Yes | 2026-06-01 |
| due_date | No | 2026-06-30 |
| amount | Yes | 1200.50 |
| currency | No | MYR |
| status | No | unpaid |
| notes | No | Monthly service fee |

Also accept common alternatives:

```txt
invoice_no, invoiceNo, invoice number, invoice id
customer_name, customerName, customer, name
invoice_date, invoiceDate, date
due_date, dueDate
amount, total, total_amount
currency
status
notes, remark, remarks
```

Default values:

```txt
currency = "MYR"
status = "unpaid"
```

---

## 5. Data Models

Create this file:

```txt
src/types/invoice.ts
```

Use these types:

```ts
export type UploadStatus =
  | "pending"
  | "imported"
  | "has_errors"
  | "archived";

export type InvoiceStatus =
  | "unpaid"
  | "paid"
  | "overdue"
  | "cancelled";

export type UploadRecord = {
  id: string;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  updatedAt: string;
  status: UploadStatus;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  invoiceIds: string[];
  errors: UploadRowError[];
};

export type UploadRowError = {
  rowNumber: number;
  message: string;
  rawData: Record<string, unknown>;
};

export type InvoiceRecord = {
  id: string;
  uploadId: string;
  invoiceNo: string;
  customerName: string;
  invoiceDate: string;
  dueDate?: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  rawData?: Record<string, unknown>;
};
```

---

## 6. Zustand Store Plan

Create:

```txt
src/store/useInvoiceStore.ts
```

Store state:

```ts
type InvoiceStoreState = {
  uploads: UploadRecord[];
  invoices: InvoiceRecord[];

  addUpload: (upload: UploadRecord, invoices: InvoiceRecord[]) => void;
  updateUpload: (uploadId: string, patch: Partial<UploadRecord>) => void;
  deleteUpload: (uploadId: string) => void;

  updateInvoice: (invoiceId: string, patch: Partial<InvoiceRecord>) => void;
  deleteInvoice: (invoiceId: string) => void;

  clearAllData: () => void;
};
```

Important behavior:

### `addUpload`

Adds the upload record and invoices.

### `deleteUpload`

Deletes:

1. Upload record.
2. All invoices where `invoice.uploadId === uploadId`.

### `updateUpload`

Allows status change, for example:

```txt
imported → archived
has_errors → archived
pending → imported
```

### `updateInvoice`

Allows editing invoice fields.

### `deleteInvoice`

Deletes one invoice. Also remove that invoice id from the related upload’s `invoiceIds`.

### Zustand Persist

Use Zustand persist:

```ts
persist(
  storeCreator,
  {
    name: "invoice-manager-poc",
  }
)
```

---

## 7. Folder Structure

Use this structure:

```txt
src/
  app/
    App.tsx
    routes.tsx

  components/
    layout/
      AppLayout.tsx
      Sidebar.tsx
      Topbar.tsx
      PageHeader.tsx

    common/
      StatusBadge.tsx
      ConfirmDialog.tsx
      EmptyState.tsx
      SearchInput.tsx

    ui/
      shadcn generated components

  features/
    dashboard/
      DashboardPage.tsx
      DashboardStats.tsx
      RecentUploads.tsx
      RecentInvoices.tsx

    uploads/
      UploadsPage.tsx
      UploadDropzone.tsx
      UploadHistoryTable.tsx
      UploadDetailsDialog.tsx
      EditUploadDialog.tsx

    invoices/
      InvoicesPage.tsx
      InvoiceTable.tsx
      InvoiceFilters.tsx
      EditInvoiceDialog.tsx

  lib/
    excel/
      parseInvoiceExcel.ts
      normalizeExcelRow.ts
      validateInvoiceRow.ts

    format.ts
    ids.ts
    cn.ts

  store/
    useInvoiceStore.ts

  types/
    invoice.ts

  main.tsx
  index.css
```

---

## 8. UI Layout

Match the screenshot style.

### App Layout

Overall:

```txt
Left sidebar
Main content area
Top header/search
Rounded cards
Light gray page background
White content cards
Purple brand color
```

Suggested colors:

```txt
Page background: #eeeeee
Card background: #ffffff
Sidebar background: #ffffff
Primary purple: #5E1B68
Muted purple: #9B73A5
Text: #111111
Muted text: #8A8A8A
```

### Sidebar

Items:

```txt
Dashboard
Uploads
Invoices
Settings
```

Settings can be non-functional for now.

Active menu item:

```txt
Light purple background
Purple text
Icon
Rounded rectangle
```

### Topbar

Show:

```txt
Page title
Breadcrumb
Search input
```

Example:

```txt
Invoices & Billing
Dashboard / Uploads
[ Search... ]
```

Search can update global/current page search state or be page-local.

---

## 9. shadcn/ui Components Needed

Install/generate these components:

```txt
button
input
card
table
badge
dialog
dropdown-menu
select
label
separator
checkbox
alert
textarea
```

Optional:

```txt
tabs
sheet
toast / sonner
```

Use `sonner` for simple success/error messages.

Example toast messages:

```txt
"Excel imported successfully"
"Some rows have errors"
"Upload deleted"
"Invoice updated"
```

---

## 10. Excel Parsing Logic

Create:

```txt
src/lib/excel/parseInvoiceExcel.ts
```

Flow:

```txt
function parseInvoiceExcel(file: File): Promise<{
  upload: UploadRecord;
  invoices: InvoiceRecord[];
}>
```

Steps:

1. Read file as `ArrayBuffer`.
2. Parse workbook using `xlsx`.
3. Get first sheet.
4. Convert sheet to JSON.
5. Normalize headers.
6. Validate rows.
7. Generate upload id.
8. Generate invoice ids.
9. Return upload and invoice records.

Pseudo flow:

```ts
const arrayBuffer = await file.arrayBuffer();
const workbook = XLSX.read(arrayBuffer);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
  defval: "",
});
```

Validation rules:

```txt
invoiceNo is required
customerName is required
invoiceDate is required
amount is required
amount must be valid number
status must be valid invoice status if provided
```

If row invalid:

```txt
Do not create invoice
Add to upload.errors
```

Upload status rule:

```txt
If validRows === 0:
  status = "has_errors"

If invalidRows > 0:
  status = "has_errors"

If invalidRows === 0 and validRows > 0:
  status = "imported"
```

---

## 11. Page Details

### DashboardPage

File:

```txt
src/features/dashboard/DashboardPage.tsx
```

Shows:

```txt
Stats cards
Recent uploads
Recent invoices
```

Stats calculation:

```ts
const totalInvoices = invoices.length;
const totalUploads = uploads.length;
const paidInvoices = invoices.filter(x => x.status === "paid").length;
const unpaidInvoices = invoices.filter(x => x.status === "unpaid").length;
const totalAmount = invoices.reduce((sum, x) => sum + x.amount, 0);
```

---

### UploadsPage

File:

```txt
src/features/uploads/UploadsPage.tsx
```

Sections:

```txt
Upload Excel card
Upload history card
```

Upload flow:

```txt
User picks file
Parse file
Save upload and invoices to Zustand
Show toast
Update table
```

Upload history actions:

```txt
View Details
Edit Status
Delete
```

Delete confirmation:

```txt
"Deleting this upload will also delete all invoices imported from it."
```

---

### InvoicesPage

File:

```txt
src/features/invoices/InvoicesPage.tsx
```

Sections:

```txt
Search/filter bar
Invoice table
```

Filters:

```ts
searchText
statusFilter
uploadFilter
```

Filtered invoices:

```ts
const filteredInvoices = invoices.filter(...)
```

Actions:

```txt
Edit invoice
Delete invoice
Change status
```

Edit invoice dialog fields:

```txt
Invoice No
Customer Name
Invoice Date
Due Date
Amount
Currency
Status
Notes
```

---

## 12. Minimal UX Rules

Use these rules for POC:

1. User can upload only `.xlsx` or `.xls`.
2. Parse only the first sheet.
3. Invalid rows are skipped.
4. Upload record still saves even if some rows are invalid.
5. User can view invalid row errors in upload detail dialog.
6. Deleting upload deletes all related invoices.
7. All data stays in browser localStorage.
8. Refreshing browser should keep data.
9. No pagination required unless data becomes large.
10. For table overflow, use horizontal scroll.

---

## 13. Acceptance Criteria

Codex should complete the POC when these are true:

### Layout

- App has left sidebar.
- Sidebar has Dashboard, Uploads, Invoices, Settings.
- Active page is highlighted.
- Main page uses light gray background and white rounded cards.
- UI roughly matches the uploaded screenshot.

### Dashboard

- Shows total invoice count.
- Shows upload count.
- Shows paid/unpaid count.
- Shows total amount.
- Shows recent uploads.
- Shows recent invoices.

### Uploads

- User can upload Excel file.
- Excel rows are parsed into invoice records.
- Upload history is shown.
- Upload status is shown with badge.
- User can view upload details.
- User can edit upload status.
- User can delete upload.
- Deleting upload removes related invoices.

### Invoices

- User can view all imported invoices.
- User can search invoice number/customer.
- User can filter by status.
- User can edit invoice.
- User can delete invoice.
- User can update invoice status.

### Persistence

- Data remains after browser refresh.
- `clearAllData` exists for testing/reset.

---

## 14. Implementation Steps for Codex

Give Codex this order:

```txt
1. Create Vite React TypeScript project.
2. Install Tailwind, shadcn/ui, Zustand, xlsx, lucide-react, react-router-dom.
3. Add shadcn/ui components.
4. Create folder structure.
5. Create invoice/upload TypeScript types.
6. Create Zustand store with persist.
7. Create Excel parsing utilities.
8. Create main layout: sidebar, topbar, content wrapper.
9. Create Dashboard page.
10. Create Uploads page.
11. Create Invoices page.
12. Add dialogs for edit/delete/view details.
13. Add search/filter behavior.
14. Add toast messages.
15. Polish styles to match screenshot.
16. Test with sample Excel file.
```

---

## 15. Copy-Paste Prompt for Codex

Paste this directly to Codex:

```txt
Build a minimal POC Invoice Manager using React, Vite, TypeScript, shadcn/ui, Tailwind CSS, Zustand with persist, xlsx, lucide-react, and react-router-dom.

The app has 3 main pages:

1. Dashboard
2. Uploads
3. Invoices

The UI should match a clean invoice dashboard style:
- Left sidebar
- Light gray app background
- White rounded cards
- Purple brand color
- Search input in the top right
- Sidebar menu with Dashboard, Uploads, Invoices, Settings
- Active menu item should have light purple background

Use these routes:
- /dashboard
- /uploads
- /invoices

Settings can be a disabled/non-functional sidebar item.

This is a POC only:
- No backend
- No auth
- No database
- Persist all app data using Zustand persist/localStorage
- Do not permanently store the original Excel file
- Store only parsed invoices and upload metadata

Data models:

UploadRecord:
- id
- fileName
- fileSize
- uploadedAt
- updatedAt
- status: "pending" | "imported" | "has_errors" | "archived"
- totalRows
- validRows
- invalidRows
- invoiceIds
- errors

UploadRowError:
- rowNumber
- message
- rawData

InvoiceRecord:
- id
- uploadId
- invoiceNo
- customerName
- invoiceDate
- dueDate optional
- amount
- currency
- status: "unpaid" | "paid" | "overdue" | "cancelled"
- notes optional
- createdAt
- updatedAt
- rawData optional

Excel upload requirements:
- Accept .xlsx and .xls
- Parse first sheet only
- Use xlsx package
- Convert rows to JSON
- Normalize column names
- Support these columns:
  - invoice_no, invoiceNo, invoice number, invoice id
  - customer_name, customerName, customer, name
  - invoice_date, invoiceDate, date
  - due_date, dueDate
  - amount, total, total_amount
  - currency
  - status
  - notes, remark, remarks
- Required fields:
  - invoiceNo
  - customerName
  - invoiceDate
  - amount
- Default currency is MYR
- Default status is unpaid
- Invalid rows should be skipped and stored in upload.errors
- If some rows are invalid, upload status should be has_errors
- If all valid, upload status should be imported

Zustand store should contain:
- uploads
- invoices
- addUpload(upload, invoices)
- updateUpload(uploadId, patch)
- deleteUpload(uploadId)
- updateInvoice(invoiceId, patch)
- deleteInvoice(invoiceId)
- clearAllData()

deleteUpload must also delete all invoices where invoice.uploadId matches uploadId.

Pages:

Dashboard page:
- Show stat cards:
  - Total Invoices
  - Total Uploads
  - Paid Invoices
  - Unpaid Invoices
  - Total Invoice Amount
- Show recent 5 uploads
- Show recent 5 invoices

Uploads page:
- Upload card with drag/drop or file input
- Upload history table with:
  - checkbox
  - file name
  - uploaded date
  - status badge
  - total rows
  - valid rows
  - invalid rows
  - actions
- Actions:
  - view details
  - edit status
  - delete
- View details dialog should show upload metadata and row errors
- Delete confirmation should warn that invoices from this upload will also be deleted

Invoices page:
- Search/filter bar
- Search by invoice no or customer name
- Filter by status
- Filter by upload
- Invoice table with:
  - checkbox
  - invoice no
  - customer name
  - invoice date
  - due date
  - amount
  - currency
  - status badge
  - source upload file name
  - actions
- Actions:
  - edit invoice
  - delete invoice
  - change status
- Edit invoice dialog should allow editing:
  - invoice no
  - customer name
  - invoice date
  - due date
  - amount
  - currency
  - status
  - notes

Use shadcn/ui components:
- button
- input
- card
- table
- badge
- dialog
- dropdown-menu
- select
- label
- checkbox
- textarea
- alert
- separator

Use sonner or simple toast for feedback messages.

Create this folder structure:

src/
  app/
    App.tsx
    routes.tsx

  components/
    layout/
      AppLayout.tsx
      Sidebar.tsx
      Topbar.tsx
      PageHeader.tsx

    common/
      StatusBadge.tsx
      ConfirmDialog.tsx
      EmptyState.tsx
      SearchInput.tsx

  features/
    dashboard/
      DashboardPage.tsx
      DashboardStats.tsx
      RecentUploads.tsx
      RecentInvoices.tsx

    uploads/
      UploadsPage.tsx
      UploadDropzone.tsx
      UploadHistoryTable.tsx
      UploadDetailsDialog.tsx
      EditUploadDialog.tsx

    invoices/
      InvoicesPage.tsx
      InvoiceTable.tsx
      InvoiceFilters.tsx
      EditInvoiceDialog.tsx

  lib/
    excel/
      parseInvoiceExcel.ts
      normalizeExcelRow.ts
      validateInvoiceRow.ts

    format.ts
    ids.ts
    cn.ts

  store/
    useInvoiceStore.ts

  types/
    invoice.ts

  main.tsx
  index.css

Acceptance criteria:
- App runs locally.
- Sidebar navigation works.
- Dashboard shows stats.
- User can upload Excel.
- Excel rows become invoice records.
- Invalid rows are shown in upload detail.
- Uploads can be edited/deleted.
- Invoices can be viewed/edited/deleted.
- Invoice status can be changed.
- Data persists after browser refresh.
- Layout visually resembles the provided screenshot.
```

---

## 16. Small Requirement Decisions Locked In

For POC, use these defaults:

```txt
Currency: MYR
Backend: none
Storage: localStorage
Excel parsing: first sheet only
Invoice status: unpaid, paid, overdue, cancelled
Upload status: pending, imported, has_errors, archived
Delete upload behavior: cascade delete related invoices
```

The only requirement to confirm before coding is the exact Excel column format. However, the plan above already handles flexible column names, so development can start without waiting.
