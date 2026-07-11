# 🚀 AI CRM CSV Importer

An AI-powered CSV Importer built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **React** that intelligently maps CSV data into the **GrowEasy CRM** format.

The application allows users to upload any CSV file, preview the data, confirm the import, and view successfully imported as well as skipped records with an intuitive and responsive interface.

---

## ✨ Features

- 📂 Drag & Drop CSV Upload
- 👀 CSV Preview before importing
- 🤖 AI-powered CRM field mapping
- ✅ Import confirmation dialog
- 📊 Import progress indicator
- 📈 Import summary dashboard
- 📋 CRM Result table
- ❌ Skipped records report with reasons
- 🔍 Search records
- 📱 Fully Responsive Design
- 🎨 Modern UI built with Tailwind CSS

---

## 🛠 Tech Stack

- **Next.js 15 (App Router)**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Papaparse** (CSV Parsing)
- **React Dropzone** (File Upload)
- **Lucide React** (Icons)

---

## 📁 Project Structure

```
app/
│
├── api/
│   └── import/
│
├── components/
│   ├── ConfirmDialog.tsx
│   ├── EmptyState.tsx
│   ├── ErrorAlert.tsx
│   ├── Header.tsx
│   ├── ImportButton.tsx
│   ├── ImportProgress.tsx
│   ├── ImportSummary.tsx
│   ├── LoadingOverlay.tsx
│   ├── PreviewTable.tsx
│   ├── ResultTable.tsx
│   ├── SearchBar.tsx
│   ├── SkippedRecordsTable.tsx
│   ├── StatusBadge.tsx
│   ├── SummaryCards.tsx
│   └── UploadZone.tsx
│
├── types/
│
└── page.tsx
```

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/your-username/ai-crm-importer.git
```

Move into the project

```bash
cd ai-crm-importer
```

Install dependencies

```bash
npm install
```

or

```bash
pnpm install
```

Start the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## 📥 Usage

### 1. Upload CSV

- Drag & drop a CSV file
- Or click **Browse Files**

---

### 2. Preview

Review the uploaded CSV before import.

---

### 3. Confirm

Click **Confirm Import** to begin processing.

---

### 4. AI Processing

The importer will

- Parse CSV
- Map fields into CRM format
- Validate records
- Skip invalid entries

---

### 5. Results

After processing you'll see

- Import Summary
- Imported Records
- Skipped Records
- Success Rate

---

## 📊 Supported CSV

The importer accepts standard **CSV (.csv)** files.

Example:

| Name | Email | Phone | Company |
|------|-------|--------|----------|
| John Doe | john@gmail.com | 9876543210 | ABC Pvt Ltd |

---

## 🎨 UI Components

- Upload Zone
- Confirmation Dialog
- Progress Indicator
- Summary Cards
- Preview Table
- Result Table
- Search Bar
- Status Badge
- Error Alerts
- Empty State

---

## 📱 Responsive Design

The application is fully responsive and optimized for

- 📱 Mobile
- 📱 Tablet
- 💻 Laptop
- 🖥 Desktop

---

## ⚡ Performance

- Client-side CSV parsing
- Efficient table rendering
- Lazy UI updates
- Optimized React components
- Fast file uploads

---

## 📦 Dependencies

```json
{
  "next": "^15.x",
  "react": "^19.x",
  "typescript": "^5.x",
  "tailwindcss": "^4.x",
  "papaparse": "^5.x",
  "react-dropzone": "^14.x",
  "lucide-react": "^0.x"
}
```

---

## 📸 Screenshots

You can add screenshots here.

```
screenshots/

home.png

preview.png

summary.png

results.png
```

---

## Future Improvements

- Export imported data
- Pagination
- Dark mode
- File upload history
- Authentication
- Bulk import analytics
- Multiple file uploads
- Advanced filtering
- Sorting
- Retry skipped records

---

## License

This project was developed as part of the **GrowEasy AI CRM Importer Assignment**.

---

## Author

**Ridham Sharma**

GitHub: https://github.com/Ridham-sharma19

LinkedIn: *(Add your LinkedIn profile)*

---

Made with ❤️ using Next.js + TypeScript + Tailwind CSS