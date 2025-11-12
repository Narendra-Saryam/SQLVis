# JOIN Operations Guide

## 🔗 Setting Up Tables for JOIN

### Step 1: Upload Two CSV Files

The SQL Visualizer now supports **two tables** for JOIN operations!

#### Table 1 (Primary): Employee Data
Upload `employee_with_dept_id.csv`:
```csv
id,name,dept_id,salary
1,Alice,1,45000
2,Bob,2,28000
3,Charlie,1,30000
4,Diana,3,27000
5,Evan,2,52000
6,Frank,5,48000
```

#### Table 2 (Secondary): Department Data
Upload `department.csv`:
```csv
id,dept_name,location,manager
1,Engineering,San Francisco,Alice Johnson
2,Sales,New York,Bob Smith
3,HR,Chicago,Carol Williams
4,Marketing,Los Angeles,David Brown
5,IT,Seattle,Eve Davis
```

### Step 2: Notice the Relationship
- `employee_with_dept_id.dept_id` → references → `department.id`
- This is a **foreign key relationship**

---

## 📊 Current JOIN Support Status

### ✅ What Works Now
- **Multiple table upload**: Upload 2 separate CSV files
- **Table management**: View loaded tables with row counts
- **Basic queries**: Each table can be queried individually

### 🚧 Coming Soon (Phase 3)
- **INNER JOIN**: Match rows from both tables
- **LEFT JOIN**: All left rows + matching right rows
- **RIGHT JOIN**: All right rows + matching left rows
- **JOIN visualization**: Side-by-side tables with animated connections

---

## 🎯 Example Queries (When JOIN is Implemented)

### Basic INNER JOIN
```sql
SELECT e.name, d.dept_name, e.salary
FROM employee_with_dept_id e
INNER JOIN department d ON e.dept_id = d.id
```

**Expected Output:**
| name    | dept_name    | salary |
|---------|--------------|--------|
| Alice   | Engineering  | 45000  |
| Bob     | Sales        | 28000  |
| Charlie | Engineering  | 30000  |
| Diana   | HR           | 27000  |
| Evan    | Sales        | 52000  |
| Frank   | IT           | 48000  |

---

### JOIN with WHERE
```sql
SELECT e.name, d.dept_name, d.location
FROM employee_with_dept_id e
INNER JOIN department d ON e.dept_id = d.id
WHERE e.salary > 40000
```

**Expected Output:**
| name  | dept_name   | location      |
|-------|-------------|---------------|
| Alice | Engineering | San Francisco |
| Evan  | Sales       | New York      |
| Frank | IT          | Seattle       |

---

### JOIN with ORDER BY
```sql
SELECT e.name, d.dept_name, e.salary
FROM employee_with_dept_id e
INNER JOIN department d ON e.dept_id = d.id
ORDER BY e.salary DESC
LIMIT 3
```

**Expected Output (Top 3 Earners):**
| name  | dept_name   | salary |
|-------|-------------|--------|
| Evan  | Sales       | 52000  |
| Frank | IT          | 48000  |
| Alice | Engineering | 45000  |

---

## 🎨 JOIN Visualization Flow (Planned)

### Step 1: Show Both Tables
```
┌─── employee_with_dept_id ───┐     ┌──── department ────┐
│ id │ name    │ dept_id │ ... │     │ id │ dept_name │ ... │
├────┼─────────┼─────────┼─────┤     ├────┼───────────┼─────┤
│ 1  │ Alice   │ 1       │ ... │     │ 1  │ Eng.      │ ... │
│ 2  │ Bob     │ 2       │ ... │     │ 2  │ Sales     │ ... │
└────┴─────────┴─────────┴─────┘     └────┴───────────┴─────┘
```

### Step 2: Highlight JOIN Columns
```
                dept_id ←─────→ id
                (FK)            (PK)
```

### Step 3: Animate Connections
For each row in left table:
1. Highlight current employee row
2. Scan department table for matching `id`
3. Draw animated arrow when match found
4. Glow both rows
5. Merge data and add to result

### Step 4: Build Result Table
```
┌──────── Joined Result ─────────┐
│ name    │ dept_name │ salary  │
├─────────┼───────────┼─────────┤
│ Alice   │ Eng.      │ 45000   │ ← merged from both tables
│ Bob     │ Sales     │ 28000   │
└─────────┴───────────┴─────────┘
```

---

## 🔧 Implementation Roadmap

### Phase 3A: Parser Enhancement
- [ ] Detect `JOIN` keyword
- [ ] Extract join type (INNER, LEFT, RIGHT)
- [ ] Parse `ON` condition (e.g., `e.dept_id = d.id`)
- [ ] Support table aliases (e.g., `e`, `d`)

### Phase 3B: Executor Enhancement
- [ ] Implement INNER JOIN logic
- [ ] Implement LEFT JOIN logic
- [ ] Handle NULL values for unmatched rows
- [ ] Support column prefixes (`e.name`, `d.dept_name`)

### Phase 3C: Animation Enhancement
- [ ] Side-by-side table display
- [ ] Animated connection arrows
- [ ] Row matching highlights
- [ ] Merged row animation

### Phase 3D: UI Enhancement
- [ ] Two-table grid layout
- [ ] Toggle between tables
- [ ] Connection line visualization
- [ ] JOIN type selector (INNER/LEFT/RIGHT)

---

## 💡 Testing Your Setup

### Test 1: Query Table 1
```sql
SELECT name, salary FROM employee_with_dept_id WHERE salary > 30000
```
Should show employees with high salaries.

### Test 2: Query Table 2
```sql
SELECT dept_name, location FROM department ORDER BY dept_name
```
Should show all departments alphabetically.

### Test 3: Verify Data Loaded
Check the "Loaded Tables" section at the top:
- ✅ employee_with_dept_id (6 rows)
- ✅ department (5 rows)

---

## 📚 JOIN Types Reference

### INNER JOIN (Most Common)
Only rows with matches in **both** tables.
```
Employee    Department     Result
┌─────┐     ┌─────┐       ┌─────┐
│  A  │────→│  A  │   =   │ A+A │
│  B  │  ✗  │  C  │       └─────┘
└─────┘     └─────┘
```

### LEFT JOIN
**All** left rows + matching right rows (NULL if no match).
```
Employee    Department     Result
┌─────┐     ┌─────┐       ┌──────┐
│  A  │────→│  A  │   =   │ A+A  │
│  B  │  ✗  │  C  │       │ B+∅  │ (NULL)
└─────┘     └─────┘       └──────┘
```

### RIGHT JOIN
**All** right rows + matching left rows (NULL if no match).
```
Employee    Department     Result
┌─────┐     ┌─────┐       ┌──────┐
│  A  │────→│  A  │   =   │ A+A  │
│  B  │     │  C  │←──✗   │ ∅+C  │ (NULL)
└─────┘     └─────┘       └──────┘
```

---

## 🎯 Next Steps

1. **Upload both CSV files** using the two upload buttons
2. **Verify tables loaded** in the status display
3. **Wait for JOIN implementation** (Phase 3) or contribute!
4. **Try example queries** once JOIN is supported

---

## 🤝 Contributing

Want to implement JOIN support? See:
- [IMPLEMENTATION.md](./IMPLEMENTATION.md) - Technical guide
- [ROADMAP.md](./ROADMAP.md) - Phase 3 details
- [FEATURES.md](./FEATURES.md) - Feature checklist

**Priority:** JOIN is marked as Phase 3 high-priority feature!

---

**Status:** Multi-table upload ✅ Complete | JOIN execution 🚧 Planned
**Last Updated:** November 12, 2025
