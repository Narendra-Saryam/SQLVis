# SQL-to-Excel Visualizer

An interactive Next.js 15 web application that visualizes SQL query execution step-by-step on an Excel-like animated spreadsheet.

## � What's New in v1.2.0

### Multi-Table Support for JOIN Operations! 🎉
- **Dual CSV Upload**: Upload two separate CSV files with dedicated buttons
- **Table Management**: View all loaded tables with row counts
- **JOIN Preparation**: Foundation for upcoming INNER JOIN, LEFT JOIN visualization
- **Sample Data Included**: Pre-built employee & department CSV files with relationships

**Quick Start:**
1. Click "📊 Upload Table 1" → select `employee_with_dept_id.csv`
2. Click "📋 Upload Table 2" → select `department.csv`  
3. Query either table independently
4. Ready for JOIN implementation (Phase 3)!

📖 **See:** [MULTI_TABLE_FEATURE.md](./MULTI_TABLE_FEATURE.md) | [JOIN_GUIDE.md](./JOIN_GUIDE.md)

---

## �🎯 Project Overview

This educational tool helps users understand how SQL queries execute by:
- Parsing SQL queries (SELECT, WHERE, DISTINCT, ORDER BY, LIMIT)
- Animating execution steps (table scan → filter → sort → projection → result)
- Displaying all actions on an Excel-like animated grid with dark purple theme
- Explaining each step visually and textually

## 🚀 Features

### ✅ Implemented (Level 1 - Complete)
- **SELECT**: Column projection with highlighting
- **FROM**: Table scanning with glow effect
- **WHERE**: Row-by-row predicate evaluation (>=, <=, =, >, <, !=)
- **DISTINCT**: Duplicate removal with fade animation
- **ORDER BY**: Animated row reordering (ASC/DESC)
- **LIMIT**: Result set restriction with visual feedback

### � NEW: Multi-Table Support
- **Dual CSV Upload**: Upload two separate CSV files for JOIN operations
- **Table Management**: View all loaded tables with row counts
- **Table Selection**: Query any loaded table by name
- **Sample JOIN Data**: Pre-built employee and department CSV files included

### �🎨 UI Features
- **SQL Query Editor**: Monaco Editor (VSCode-style) with syntax highlighting
- **Example Queries**: Quick-load buttons for common patterns
- **Step-by-step Animation**: Visual execution with smooth transitions
- **Interactive Controls**: Play, pause, next, previous, reset, speed control (0.5x - 2x)
- **Dual CSV Upload Buttons**: Separate upload buttons for Table 1 (Primary) and Table 2 (Secondary)
- **Result Export**: Download query results as CSV
- **Excel-Style Grid**: Row numbers, alternating colors, professional borders
- **Dark Purple Theme**: Modern color scheme throughout
- **Accessible**: ARIA labels and keyboard navigation
- **Responsive Design**: Works on desktop and tablet devices

## 🧩 Tech Stack

- **Framework**: Next.js 15.5.6 (App Router)
- **Language**: JavaScript (JSX)
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion 11.5
- **Code Editor**: Monaco Editor 4.6
- **State Management**: React 19 Hooks
- **CSV Processing**: PapaParse 5.4.1
- **Icons**: Lucide React 0.441

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3001](http://localhost:3001) to view the application.


## 🎓 Example Queries

Click the **Examples** button in the UI or try these queries:

### 1. Basic SELECT with WHERE
```sql
SELECT name, dep FROM employeeTable WHERE salary >= 30000
```
**Concept:** Row-by-row filtering with pass/fail animation

### 2. DISTINCT (Remove Duplicates)
```sql
SELECT DISTINCT dep FROM employeeTable
```
**Concept:** Highlight duplicates → fade out → show unique values

### 3. ORDER BY (Sorting)
```sql
SELECT name, salary FROM employeeTable ORDER BY salary DESC
```
**Concept:** Animate rows sliding into sorted positions

### 4. LIMIT (Top N Results)
```sql
SELECT name, salary FROM employeeTable ORDER BY salary DESC LIMIT 3
```
**Concept:** Highlight top 3 rows, fade out rest

### 5. Combined Operations
```sql
SELECT DISTINCT dep FROM employeeTable WHERE dep != 'HR' ORDER BY dep LIMIT 2
```
**Concept:** Filter → deduplicate → sort → limit

📚 **More examples:** See [EXAMPLES.md](./EXAMPLES.md) for 18+ query patterns

### Sample Data (employeeTable)
| id | name    | dep         | salary |
|----|---------|-------------|--------|
| 1  | Alice   | Engineering | 45000  |
| 2  | Bob     | Sales       | 28000  |
| 3  | Charlie | Engineering | 30000  |
| 4  | Diana   | HR          | 27000  |
| 5  | Evan    | Sales       | 52000  |

### Execution Flow
1. **Table Scan**: Glow entire table
2. **Column Selection**: Highlight selected columns
3. **WHERE Evaluation**: Row-by-row predicate checks (PASS/FAIL)
4. **ORDER BY** *(if specified)*: Animate sorting
5. **DISTINCT** *(if specified)*: Remove duplicates
6. **LIMIT** *(if specified)*: Show only top N rows
7. **Result Building**: Display final output

## 🛠️ Project Structure

```
SQLVis/
├── app/
│   ├── components/
│   │   ├── AnimationController.jsx  # Playback controls
│   │   ├── DataGrid.jsx             # Excel-like spreadsheet (purple theme)
│   │   ├── QueryInput.jsx           # Monaco SQL editor + examples
│   │   ├── QueryLog.jsx             # Execution log sidebar
│   │   ├── ResultTable.jsx          # Final results display
│   │   ├── StepCaption.jsx          # Current step narration
│   │   └── UploadCSV.jsx            # CSV file upload
│   ├── globals.css                  # Global styles + animations
│   ├── layout.jsx                   # Root layout
│   └── page.jsx                     # Main application page
├── src/
│   └── utils/
│       ├── animationSteps.js        # Animation step generator
│       ├── csvUtils.js              # CSV parsing/export
│       ├── queryExecutor.js         # SQL execution logic (filter, sort, limit)
│       └── sqlParser.js             # SQL parser (DISTINCT, ORDER BY, LIMIT)
├── public/
│   └── sample.csv                   # Default employee dataset
├── ROADMAP.md                       # Feature roadmap (Level 1-10)
├── EXAMPLES.md                      # 18+ query examples
├── IMPLEMENTATION.md                # Implementation guide for contributors
├── FEATURES.md                      # Feature checklist tracker
├── package.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Key Components

### QueryInput
Monaco Editor component for SQL query input with:
- Syntax highlighting
- Example query buttons (DISTINCT, ORDER BY, LIMIT, etc.)
- Run button with keyboard support

### DataGrid
Animated spreadsheet-style table with cell highlighting and row fading.

### AnimationController
Playback controls with play/pause/next/previous buttons and speed adjustment.

### StepCaption
Accessible narration component showing current execution step.

### QueryLog
Sidebar displaying pseudo-execution log with step progression.

### ResultTable
Final query results with export to CSV functionality.

## 📖 Supported SQL Syntax

### ✅ Currently Supported (Level 1 Complete)

```sql
SELECT [DISTINCT] column1, column2, ... | *
FROM tableName
[WHERE column operator value]
[ORDER BY column [ASC|DESC]]
[LIMIT number]
```

**Supported Operators**: `>=`, `<=`, `=`, `>`, `<`, `!=`

**Examples:**
- `SELECT * FROM employeeTable`
- `SELECT DISTINCT dep FROM employeeTable`
- `SELECT name, salary FROM employeeTable WHERE salary > 30000`
- `SELECT * FROM employeeTable ORDER BY salary DESC`
- `SELECT * FROM employeeTable LIMIT 5`
- `SELECT name FROM employeeTable WHERE dep = 'IT' ORDER BY salary DESC LIMIT 3`

### 🚧 Coming Soon (See [ROADMAP.md](./ROADMAP.md))

**Level 2 - Aggregation:**
- `GROUP BY`, `COUNT()`, `SUM()`, `AVG()`, `MAX()`, `MIN()`, `HAVING`

**Level 3 - JOINs:**
- `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`, `CROSS JOIN`

**Level 4 - Subqueries:**
- Subqueries in `WHERE` and `FROM`, `IN`, `EXISTS`

**Level 5+ - Advanced:**
- Set operations (`UNION`, `INTERSECT`, `EXCEPT`)
- Data manipulation (`INSERT`, `UPDATE`, `DELETE`)
- Window functions (`ROW_NUMBER()`, `RANK()`, `OVER()`)
- Advanced functions (`CASE`, `COALESCE`, string/date functions)

## 🔧 Customization

### Adding Custom Data
1. Click "Upload CSV" button in the UI
2. Select a CSV file with headers
3. Query against your custom table

### Modifying Animation Speed
Use the speed control buttons: **0.5x**, **1x**, **2x**

### Extending SQL Support
1. Edit `src/utils/sqlParser.js` to parse new syntax
2. Update `src/utils/queryExecutor.js` to execute logic
3. Add animation steps in `src/utils/animationSteps.js`
4. See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for detailed guide

## 🚀 Deployment

This project is configured for deployment on Vercel:

```bash
# Deploy to Vercel
npm install -g vercel
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## � Documentation

- **[ROADMAP.md](./ROADMAP.md)** - Complete feature roadmap (Level 1-10)
- **[EXAMPLES.md](./EXAMPLES.md)** - 18+ SQL query examples with explanations
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Developer guide for adding features
- **[FEATURES.md](./FEATURES.md)** - Feature checklist and progress tracker

## 🎯 Project Goals

1. **Educational**: Help students visualize SQL execution
2. **Interactive**: Learn by doing, not just reading
3. **Progressive**: Start simple, build to advanced concepts
4. **Beautiful**: Make learning enjoyable with smooth animations
5. **Accessible**: Support keyboard navigation and screen readers

## 🏆 Current Status

- ✅ **Level 1 Complete**: SELECT, FROM, WHERE, DISTINCT, ORDER BY, LIMIT
- 🚧 **Level 2 In Progress**: GROUP BY, aggregates (COUNT, SUM, AVG)
- 📅 **Level 3 Planned**: INNER JOIN, LEFT JOIN, RIGHT JOIN
- 📅 **Level 4+ Planned**: Subqueries, set operations, window functions

**Overall Progress**: 6/51 SQL features (12%)

## �📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

### How to Contribute
1. Fork the repository
2. Pick a feature from [FEATURES.md](./FEATURES.md)
3. Follow the implementation guide in [IMPLEMENTATION.md](./IMPLEMENTATION.md)
4. Submit a pull request

### Priority Features ⭐
- GROUP BY + aggregate functions
- INNER JOIN visualization
- Subquery support
- Unit tests (0% coverage currently)

## 👨‍💻 Author

Built with ❤️ for SQL learners everywhere.

---

**Version:** 1.1.0 (Basic + Extended)  
**Last Updated:** November 12, 2025  
**Status:** Active Development
