# Implementation Guide - Building SQL Features

This guide explains how to implement each SQL concept in the visualizer, step by step.

## 🏗️ Architecture Overview

The SQL visualizer consists of 4 main parts:

### 1. **Parser** (`src/utils/sqlParser.js`)
- Parses SQL text into structured objects
- Extracts SELECT, FROM, WHERE, ORDER BY, DISTINCT, LIMIT clauses
- Returns: `{ columns, table, where, orderBy, distinct, limit }`

### 2. **Executor** (`src/utils/queryExecutor.js`)
- Executes SQL logic on data arrays
- Applies filters, sorting, deduplication, limits
- Returns: Final result dataset

### 3. **Animation Generator** (`src/utils/animationSteps.js`)
- Generates step-by-step execution timeline
- Creates animation steps with descriptions
- Returns: Array of `{ id, type, description, highlightColumns, highlightRows, duration }`

### 4. **Visualizer** (`app/components/DataGrid.jsx`)
- Renders Excel-like animated spreadsheet
- Highlights cells/rows based on current step
- Uses Framer Motion for smooth transitions

---

## 📦 PHASE 1: Basic Queries (✅ DONE)

### ✅ SELECT + FROM + WHERE

**Parser Implementation:**
```javascript
// Extract columns
const selectMatch = query.match(/SELECT\s+(.*?)\s+FROM/i);
const columns = selectMatch[1] === '*' ? ['*'] : selectMatch[1].split(',');

// Extract table
const fromMatch = query.match(/FROM\s+(\w+)/i);
const table = fromMatch[1];

// Extract WHERE condition
const whereMatch = query.match(/WHERE\s+(\w+)\s*(>=|<=|=|>|<)\s*(.+)/i);
```

**Executor Implementation:**
```javascript
let result = data;

// Apply WHERE filter
if (query.where) {
  result = data.filter(row => {
    return evaluateCondition(row[query.where.column], query.where.operator, query.where.value);
  });
}

// Project columns
result = result.map(row => {
  const projected = {};
  columns.forEach(col => projected[col] = row[col]);
  return projected;
});
```

**Animation Steps:**
1. Table scan (glow entire table)
2. Column select (highlight columns)
3. Predicate evaluation (show WHERE condition)
4. Row-by-row evaluation (PASS/FAIL animation)
5. Build result

---

## 📦 PHASE 1B: Extended Basic Features (✅ DONE)

### ✅ DISTINCT - Remove Duplicates

**Parser:**
```javascript
const distinct = /SELECT\s+DISTINCT/i.test(query);
```

**Executor:**
```javascript
if (query.distinct) {
  const seen = new Set();
  result = result.filter(row => {
    const key = JSON.stringify(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
```

**Animation:**
- Highlight duplicate rows
- Fade out duplicates
- Show unique rows

**Visual Concept:**
```
Before DISTINCT:       After DISTINCT:
IT    ✓                IT    ✓
Sales ✓                Sales ✓
IT    ⚠️ (duplicate)    HR    ✓
HR    ✓
```

---

### ✅ ORDER BY - Sorting

**Parser:**
```javascript
const orderByMatch = query.match(/ORDER BY\s+(\w+)(?:\s+(ASC|DESC))?/i);
const orderBy = {
  column: orderByMatch[1],
  direction: orderByMatch[2] || 'ASC'
};
```

**Executor:**
```javascript
if (query.orderBy) {
  result = result.sort((a, b) => {
    const valA = a[query.orderBy.column];
    const valB = b[query.orderBy.column];
    const comparison = valA < valB ? -1 : valA > valB ? 1 : 0;
    return query.orderBy.direction === 'DESC' ? -comparison : comparison;
  });
}
```

**Animation:**
- Highlight sort column
- Show comparison bubbles
- Animate rows sliding into position
- Glow sorted column

**Visual Concept:**
```
Before:         Sorting:           After:
Alice 50000  →  Compare values  →  Bob   60000
Bob   60000  →  Swap if needed  →  Alice 50000
Carol 45000  →  Continue...     →  Carol 45000
```

---

### ✅ LIMIT - Restrict Results

**Parser:**
```javascript
const limitMatch = query.match(/LIMIT\s+(\d+)/i);
const limit = limitMatch ? parseInt(limitMatch[1]) : undefined;
```

**Executor:**
```javascript
if (query.limit) {
  result = result.slice(0, query.limit);
}
```

**Animation:**
- Show all filtered rows
- Highlight first N rows
- Fade out remaining rows
- Show "Limited to N rows" message

**Visual Concept:**
```
All Results:    LIMIT 3:
Row 1  ✓        Row 1  ✓✓✓
Row 2  ✓        Row 2  ✓✓✓
Row 3  ✓        Row 3  ✓✓✓
Row 4  ⚠️        Row 4  (greyed out)
Row 5  ⚠️        Row 5  (greyed out)
```

---

## 📦 PHASE 2: Aggregation (🚧 TODO)

### GROUP BY Implementation Plan

**Parser:**
```javascript
const groupByMatch = query.match(/GROUP BY\s+(\w+(?:\s*,\s*\w+)*)/i);
const groupBy = groupByMatch 
  ? groupByMatch[1].split(',').map(col => col.trim())
  : undefined;
```

**Executor:**
```javascript
if (query.groupBy) {
  const groups = {};
  
  result.forEach(row => {
    const key = query.groupBy.map(col => row[col]).join('|');
    if (!groups[key]) groups[key] = [];
    groups[key].push(row);
  });
  
  // For each group, compute aggregates
  result = Object.entries(groups).map(([key, rows]) => {
    const groupRow = {};
    query.groupBy.forEach(col => groupRow[col] = rows[0][col]);
    
    // Apply aggregate functions (COUNT, SUM, AVG, etc.)
    query.aggregates.forEach(agg => {
      groupRow[agg.alias] = computeAggregate(agg.function, rows, agg.column);
    });
    
    return groupRow;
  });
}
```

**Animation Steps:**
1. Highlight GROUP BY column(s)
2. Animate grouping - rows with same values cluster together
3. Draw colored boxes around each group
4. For each aggregate function:
   - Highlight computation column
   - Show calculation (e.g., 1 + 2 + 3 = 6)
   - Display result in aggregate cell
5. Build final grouped result

**Visual Concept:**
```
Original:              Grouped:           Aggregated:
IT    Alice 50000      ┌─ IT ──────┐      IT    AVG=52500
IT    Bob   55000  →   │ Alice 50K │  →   Sales AVG=48000
Sales Carol 45000      │ Bob   55K │
Sales Dave  51000      └───────────┘
                       ┌─ Sales ───┐
                       │ Carol 45K │
                       │ Dave  51K │
                       └───────────┘
```

### Aggregate Functions

**Parser for aggregate detection:**
```javascript
// Detect COUNT(*)
const countMatch = /COUNT\(\*?\)/i;

// Detect SUM(column)
const sumMatch = /SUM\((\w+)\)/i;

// Detect AVG(column)
const avgMatch = /AVG\((\w+)\)/i;

// Detect MAX/MIN
const maxMatch = /MAX\((\w+)\)/i;
const minMatch = /MIN\((\w+)\)/i;
```

**Executor helpers:**
```javascript
function computeAggregate(func, rows, column) {
  switch (func) {
    case 'COUNT':
      return rows.length;
    case 'SUM':
      return rows.reduce((sum, row) => sum + Number(row[column]), 0);
    case 'AVG':
      const total = rows.reduce((sum, row) => sum + Number(row[column]), 0);
      return total / rows.length;
    case 'MAX':
      return Math.max(...rows.map(row => Number(row[column])));
    case 'MIN':
      return Math.min(...rows.map(row => Number(row[column])));
  }
}
```

**Animation for COUNT:**
```
Group: IT
┌────────────────┐
│ Alice  50000   │ → Count: 1
│ Bob    55000   │ → Count: 2  ✓
└────────────────┘
Result: COUNT = 2
```

---

## 📦 PHASE 3: JOINs (🚧 TODO)

### INNER JOIN Implementation

**Data Structure:**
Need two tables loaded:
```javascript
const tables = {
  employee: [{ id: 1, name: 'Alice', dept_id: 10 }, ...],
  department: [{ id: 10, name: 'IT' }, ...]
};
```

**Parser:**
```javascript
const joinMatch = query.match(/(\w+)\s+JOIN\s+(\w+)\s+ON\s+(\w+)\.(\w+)\s*=\s*(\w+)\.(\w+)/i);

const join = {
  type: joinMatch[1].toUpperCase(), // INNER, LEFT, RIGHT, FULL
  rightTable: joinMatch[2],
  leftColumn: joinMatch[4],
  rightColumn: joinMatch[6]
};
```

**Executor:**
```javascript
if (query.join) {
  const leftData = tables[query.table];
  const rightData = tables[query.join.rightTable];
  
  result = [];
  
  leftData.forEach(leftRow => {
    rightData.forEach(rightRow => {
      if (leftRow[query.join.leftColumn] === rightRow[query.join.rightColumn]) {
        result.push({ ...leftRow, ...rightRow });
      }
    });
  });
}
```

**Animation:**
1. Show two tables side-by-side
2. Highlight join columns in both tables
3. For each row in left table:
   - Highlight current row
   - Scan right table for matches
   - Draw animated arrow when match found
   - Merge rows with glow effect
4. Build result table with merged data

**Visual Concept:**
```
employee:          department:        Result:
┌──────────┐      ┌──────────┐       ┌───────────────┐
│ Alice 10 │────→ │ 10  IT   │  =    │ Alice  IT     │
│ Bob   20 │────→ │ 20  Sales│  =    │ Bob    Sales  │
└──────────┘      └──────────┘       └───────────────┘
     ↓                  ↓
   dept_id  MATCHES   id
```

---

## 📦 PHASE 4: Subqueries (🚧 TODO)

### Subquery in WHERE

**Example:**
```sql
SELECT name FROM employee 
WHERE dept_id IN (SELECT id FROM department WHERE location = 'NY')
```

**Parser Strategy:**
1. Detect nested parentheses
2. Extract inner query
3. Parse both queries separately
4. Link them via IN/EXISTS/comparison operator

**Executor:**
```javascript
// Execute subquery first
const subqueryResult = executeQuery(query.subquery, tables[query.subquery.table]);

// Use result in outer query
const validIds = subqueryResult.map(row => row[query.subquery.columns[0]]);

result = data.filter(row => {
  return validIds.includes(row[query.where.column]);
});
```

**Animation:**
1. Highlight subquery with nested box
2. Execute inner query (mini animation)
3. Show subquery result as "temp values"
4. Use temp values for outer WHERE condition
5. Filter outer query rows
6. Build final result

**Visual Concept:**
```
Step 1: Execute subquery
department (location='NY'):
┌────────┐
│ id  10 │  → Temp Result: [10, 20]
│ id  20 │
└────────┘

Step 2: Use in outer query
employee:
Alice  10  → 10 IN [10,20]? ✓ PASS
Bob    30  → 30 IN [10,20]? ✗ FAIL
Carol  20  → 20 IN [10,20]? ✓ PASS
```

---

## 🎨 Animation Best Practices

### Timing Guidelines
- **Quick highlights:** 200-400ms (column selection)
- **Row evaluation:** 400-800ms (WHERE checks)
- **Complex operations:** 800-1200ms (sorting, grouping)
- **Pause between phases:** 300-500ms

### Color Scheme
- **Blue:** SELECT operations
- **Orange:** WHERE filtering  
- **Green:** Passing conditions
- **Red:** Failing conditions
- **Purple:** GROUP BY / aggregation
- **Yellow:** Active computation
- **Gray:** Inactive/filtered out

### Highlighting Strategy
```javascript
// Highlight entire row
highlightRows: [0, 2, 5]

// Highlight specific columns
highlightColumns: ['name', 'salary']

// Highlight specific cells
highlightCells: [{ row: 0, col: 'salary' }]

// Fade out (failed WHERE)
fadeRows: [1, 3, 4]
```

---

## 🧪 Testing Strategy

### Unit Tests for Parser
```javascript
test('parses ORDER BY correctly', () => {
  const query = 'SELECT * FROM table ORDER BY salary DESC';
  const parsed = parseSQL(query);
  expect(parsed.orderBy).toEqual({ column: 'salary', direction: 'DESC' });
});
```

### Integration Tests
```javascript
test('executes ORDER BY + LIMIT correctly', () => {
  const query = 'SELECT name FROM employees ORDER BY salary DESC LIMIT 3';
  const result = executeQuery(parseSQL(query), testData);
  expect(result).toHaveLength(3);
  expect(result[0].salary >= result[1].salary).toBe(true);
});
```

### Visual Testing
- Manual: Run each example query, verify animation flow
- Automated: Screenshot comparison with Playwright

---

## 🚀 Performance Optimization

### For Large Datasets (1000+ rows)

**Virtual Scrolling:**
```javascript
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={data.length}
  itemSize={35}
>
  {Row}
</FixedSizeList>
```

**Animation Throttling:**
```javascript
// Skip row-by-row animation for large datasets
if (data.length > 100) {
  // Show only: start → end result
} else {
  // Show full row-by-row animation
}
```

**Web Workers:**
```javascript
// Move heavy computations to worker
const worker = new Worker('./queryWorker.js');
worker.postMessage({ query, data });
worker.onmessage = (e) => {
  setResult(e.data);
};
```

---

## 📚 Resources

- **SQL Standards:** [ISO/IEC 9075](https://en.wikipedia.org/wiki/SQL)
- **Framer Motion Docs:** [framer.com/motion](https://www.framer.com/motion/)
- **Monaco Editor API:** [microsoft.github.io/monaco-editor](https://microsoft.github.io/monaco-editor/)
- **React Window:** [react-window.vercel.app](https://react-window.vercel.app/)

---

**Next Steps:**
1. ✅ Complete DISTINCT, ORDER BY, LIMIT
2. 🚧 Implement GROUP BY + aggregates
3. 🚧 Add INNER JOIN
4. 🚧 Add subquery support
5. 🚧 Implement UNION/INTERSECT

---

**Last Updated:** November 12, 2025
