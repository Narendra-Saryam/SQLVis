# Visual Guide: Multi-Table Feature

## 🎯 Overview Diagram

```
┌────────────────────────────────────────────────────────────────┐
│                   SQL-to-Excel Visualizer                       │
│                       (Version 1.2.0)                           │
└────────────────────────────────────────────────────────────────┘
                                │
                                │ Upload CSV files
                                ↓
        ┌───────────────────────────────────────────────┐
        │         Multi-Table Upload Interface          │
        │                                               │
        │  ┌──────────────┐      ┌──────────────┐     │
        │  │ Primary      │      │ Secondary    │     │
        │  │ Table:       │      │ Table:       │     │
        │  │              │      │              │     │
        │  │ 📊 Upload    │      │ 📋 Upload    │     │
        │  │    Table 1   │      │    Table 2   │     │
        │  └──────────────┘      └──────────────┘     │
        │                                               │
        │  Loaded Tables:                              │
        │  • employeeTable (6 rows)                    │
        │  • departmentTable (5 rows)                  │
        └───────────────────────────────────────────────┘
                                │
                                │ Store in state
                                ↓
        ┌───────────────────────────────────────────────┐
        │         Application State (tables)            │
        │                                               │
        │  {                                            │
        │    employeeTable: [                           │
        │      {id:1, name:'Alice', dept_id:1, ...},   │
        │      {id:2, name:'Bob', dept_id:2, ...},     │
        │      ...                                      │
        │    ],                                         │
        │    departmentTable: [                         │
        │      {id:1, dept_name:'Engineering', ...},   │
        │      {id:2, dept_name:'Sales', ...},         │
        │      ...                                      │
        │    ]                                          │
        │  }                                            │
        └───────────────────────────────────────────────┘
                                │
                                │ Query any table
                                ↓
        ┌───────────────────────────────────────────────┐
        │            SQL Query Execution                │
        │                                               │
        │  SELECT name, salary                          │
        │  FROM employeeTable                           │
        │  WHERE salary > 40000                         │
        │                                               │
        │           OR                                  │
        │                                               │
        │  SELECT dept_name, location                   │
        │  FROM departmentTable                         │
        │  ORDER BY dept_name                           │
        └───────────────────────────────────────────────┘
                                │
                                │ Animate execution
                                ↓
        ┌───────────────────────────────────────────────┐
        │         Visualized Results                    │
        │                                               │
        │  ✅ Step-by-step animation                    │
        │  ✅ Row highlighting                          │
        │  ✅ Cell filtering                            │
        │  ✅ Final result display                      │
        └───────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagram

```
User Action                State Update               Display
───────────                ────────────               ───────

Upload CSV 1   ──────────→ tables[tableName]  ──────→ "✓ Table loaded"
    │                           = data               Show row count
    │
    └─────────────────────→ primaryTable      ──────→ Set as default
                                = tableName           for queries


Upload CSV 2   ──────────→ tables[tableName2] ──────→ "✓ Table loaded"
                                = data2              Show row count


Run Query      ──────────→ Find table in      ──────→ Execute animation
                           tables object             Show results
```

---

## 📊 Table Relationship Diagram

```
┌─────────────────────────────────┐
│    employee_with_dept_id        │
├──────┬────────┬─────────┬───────┤
│  id  │  name  │ dept_id │salary │
├──────┼────────┼─────────┼───────┤
│  1   │ Alice  │    1    │ 45000 │ ─┐
│  2   │ Bob    │    2    │ 28000 │  │
│  3   │ Charlie│    1    │ 30000 │ ─┤
│  4   │ Diana  │    3    │ 27000 │  │
│  5   │ Evan   │    2    │ 52000 │  │
│  6   │ Frank  │    5    │ 48000 │  │
└──────┴────────┴─────────┴───────┘  │
                    │                 │
                    │ Foreign Key     │
                    │ References      │
                    ↓                 │
┌─────────────────────────────────────┐
│         department                  │
├──────┬────────────┬──────────┬──────┤
│  id  │ dept_name  │ location │ ...  │
├──────┼────────────┼──────────┼──────┤
│  1   │ Engineering│ SF       │ ...  │ ← Matches Alice, Charlie
│  2   │ Sales      │ NY       │ ...  │ ← Matches Bob, Evan
│  3   │ HR         │ Chicago  │ ...  │ ← Matches Diana
│  4   │ Marketing  │ LA       │ ...  │
│  5   │ IT         │ Seattle  │ ...  │ ← Matches Frank
└──────┴────────────┴──────────┴──────┘
```

---

## 🎬 User Journey Map

```
Step 1: Visit Application
┌─────────────────────────────┐
│                             │
│   Welcome to SQL Visualizer │
│                             │
│   [Default employee data    │
│    loaded automatically]    │
│                             │
└─────────────────────────────┘
         │
         │ User wants to learn JOINs
         ↓
Step 2: Upload First Table
┌─────────────────────────────┐
│  Click: 📊 Upload Table 1   │
│  Select: employee_with_     │
│          dept_id.csv        │
│                             │
│  ✓ Table loaded: 6 rows     │
└─────────────────────────────┘
         │
         ↓
Step 3: Upload Second Table
┌─────────────────────────────┐
│  Click: 📋 Upload Table 2   │
│  Select: department.csv     │
│                             │
│  ✓ Table loaded: 5 rows     │
└─────────────────────────────┘
         │
         ↓
Step 4: Verify Setup
┌─────────────────────────────┐
│  Loaded Tables:             │
│  • employeeTable (6 rows)   │
│  • departmentTable (5 rows) │
│                             │
│  ✅ Ready for queries!      │
└─────────────────────────────┘
         │
         ↓
Step 5: Query Tables
┌─────────────────────────────┐
│  SELECT name, dept_id       │
│  FROM employeeTable         │
│  WHERE salary > 40000       │
│                             │
│  [Run Query] ▶              │
└─────────────────────────────┘
         │
         ↓
Step 6: Watch Animation
┌─────────────────────────────┐
│  ⏵ Step 1: Table scan       │
│  ⏵ Step 2: Filter rows      │
│  ⏵ Step 3: Build result     │
│                             │
│  [Animated visualization]   │
└─────────────────────────────┘
         │
         ↓
Step 7: Prepare for JOINs
┌─────────────────────────────┐
│  Now ready for:             │
│                             │
│  SELECT e.name, d.dept_name │
│  FROM employee e            │
│  INNER JOIN department d    │
│  ON e.dept_id = d.id        │
│                             │
│  [Coming in Phase 3! 🚀]    │
└─────────────────────────────┘
```

---

## 🔍 Component Architecture

```
┌────────────────────────────────────────────────────────┐
│                     app/page.jsx                        │
│                   (Main Application)                    │
│                                                         │
│  State:                                                 │
│  • tables = { employeeTable: [], departmentTable: [] } │
│  • primaryTable = 'employeeTable'                      │
│  • resultData, executionSteps, currentStep, ...        │
│                                                         │
│  Handlers:                                              │
│  • handleUploadCSV(csv, filename, tableSlot)          │
│  • handleRunQuery(queryText)                           │
│  • handlePlay, handlePause, handleNext, ...            │
└────────────────────────────────────────────────────────┘
                           │
                           │ Renders components
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ↓                  ↓                  ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  UploadCSV   │  │  QueryInput  │  │   DataGrid   │
│              │  │              │  │              │
│ Props:       │  │ Props:       │  │ Props:       │
│ • onUpload   │  │ • onRunQuery │  │ • data       │
│ • label      │  │ • disabled   │  │ • highlight  │
│ • icon       │  │              │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
        │                  │                  │
        │                  │                  │
        ↓                  ↓                  ↓
   [2 instances]     [Monaco Editor]    [Excel Grid]
   📊 Table 1        SQL Syntax         Row numbers
   📋 Table 2        Highlighting       Purple theme
```

---

## 📈 State Evolution

### Before (Single Table)
```javascript
{
  sourceData: [
    {id: 1, name: 'Alice', ...},
    {id: 2, name: 'Bob', ...}
  ],
  tableName: 'employeeTable'
}
```

### After (Multi-Table)
```javascript
{
  tables: {
    employeeTable: [
      {id: 1, name: 'Alice', dept_id: 1, ...},
      {id: 2, name: 'Bob', dept_id: 2, ...}
    ],
    departmentTable: [
      {id: 1, dept_name: 'Engineering', ...},
      {id: 2, dept_name: 'Sales', ...}
    ]
  },
  primaryTable: 'employeeTable'
}
```

---

## 🎯 Feature Comparison

```
┌────────────────────┬──────────────┬─────────────────┐
│     Feature        │  v1.1.0      │    v1.2.0       │
├────────────────────┼──────────────┼─────────────────┤
│ Upload buttons     │      1       │       2         │
│ Tables supported   │      1       │   Unlimited     │
│ Table switching    │      ❌      │       ✅        │
│ Status display     │   Simple     │   Detailed      │
│ JOIN preparation   │      ❌      │       ✅        │
│ Sample JOIN data   │      ❌      │       ✅        │
│ Error messages     │   Basic      │   Enhanced      │
└────────────────────┴──────────────┴─────────────────┘
```

---

## 🚀 Future: JOIN Visualization

```
Step 1: Show Both Tables Side-by-Side
┌─────────────────┐         ┌─────────────────┐
│   Employee      │         │   Department    │
├──┬──────┬───────┤         ├──┬──────────────┤
│1 │Alice │   1   │         │1 │Engineering   │
│2 │Bob   │   2   │         │2 │Sales         │
│3 │Charlie│  1   │         │3 │HR            │
└──┴──────┴───────┘         └──┴──────────────┘

Step 2: Highlight JOIN Columns
┌─────────────────┐         ┌─────────────────┐
│   Employee      │         │   Department    │
├──┬──────┬───────┤         ├──┬──────────────┤
│1 │Alice │ 🔷 1  │◄────────┤🔷1│Engineering   │
│2 │Bob   │   2   │         │2 │Sales         │
└──┴──────┴───────┘         └──┴──────────────┘
       dept_id                      id

Step 3: Animate Connection & Merge
┌─────────────────┐         ┌─────────────────┐
│1 │Alice │   1   │────────►│1 │Engineering   │
└──┴──────┴───────┘         └──┴──────────────┘
         │                          │
         └──────────┬───────────────┘
                    ↓
              ┌──────────────────┐
              │  Alice │ Eng.    │
              │  (Merged Row)    │
              └──────────────────┘

Step 4: Build Complete Result
┌────────────────────────────────┐
│     JOIN Result Table          │
├────────┬───────────────────────┤
│ name   │ dept_name    │ salary │
├────────┼───────────────────────┤
│ Alice  │ Engineering  │ 45000  │
│ Bob    │ Sales        │ 28000  │
│Charlie │ Engineering  │ 30000  │
└────────┴───────────────────────┘
```

---

## 📱 UI Layout

```
┌────────────────────────────────────────────────────────────┐
│  SQL-to-Excel Visualizer                            [Help] │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────┐ │
│  │ Primary Table: │  │Secondary Table:│  │Loaded Tables│ │
│  │                │  │                │  │             │ │
│  │ 📊 Upload     │  │ 📋 Upload     │  │✓employee(6) │ │
│  │    Table 1     │  │    Table 2     │  │✓dept(5)     │ │
│  └────────────────┘  └────────────────┘  └─────────────┘ │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  SQL Query Editor                            [Examples] ▼ │
│  ┌────────────────────────────────────────────────────┐   │
│  │ SELECT name, salary                                │   │
│  │ FROM employeeTable                                 │   │
│  │ WHERE salary > 40000                               │   │
│  └────────────────────────────────────────────────────┘   │
│                                              [Run Query] ▶ │
├────────────────────────────────────────────────────────────┤
│  ► Step 3 of 8: Evaluating row 3...                      │
├────────────────────────────────────────────────────────────┤
│  ┌──────────────────────┐  ┌────────────────────────────┐ │
│  │   Data Grid          │  │   Query Log                │ │
│  │   (Animated)         │  │   1. Table scan            │ │
│  │                      │  │   2. Column select         │ │
│  │   [Excel-style       │  │ ► 3. Evaluating row...     │ │
│  │    table with        │  │   4. ...                   │ │
│  │    purple theme]     │  │                            │ │
│  └──────────────────────┘  └────────────────────────────┘ │
├────────────────────────────────────────────────────────────┤
│  ⏮ ⏸ ⏭ 🔄  │─────────●─────│  [0.5x] [1x] [2x]          │
│  Prev Pause Next Reset   Step 3/8      Speed              │
├────────────────────────────────────────────────────────────┤
│  Result Table                                [Export CSV]  │
│  ┌────────────────────────────────────────────────────┐   │
│  │ name    │ salary                                   │   │
│  │ Alice   │ 45000                                    │   │
│  │ Evan    │ 52000                                    │   │
│  │ Frank   │ 48000                                    │   │
│  └────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

---

**Visual Guide Complete!** 🎨  
Use this to understand the new multi-table architecture.
