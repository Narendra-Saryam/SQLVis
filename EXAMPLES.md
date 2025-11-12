# SQL Query Examples

Test these queries in the SQL-to-Excel Visualizer to see step-by-step execution!

## 🔰 Basic SELECT Queries

### Example 1: Select All
```sql
SELECT * FROM employeeTable
```
**Concept:** Shows full table scan and all columns.

### Example 2: Select Specific Columns
```sql
SELECT name, dep FROM employeeTable
```
**Concept:** Column projection - only selected columns shown.

### Example 3: Simple WHERE Filter
```sql
SELECT name, salary FROM employeeTable WHERE salary >= 30000
```
**Concept:** Row-by-row filtering animation with pass/fail visualization.

---

## 🆕 DISTINCT - Remove Duplicates

### Example 4: Find Unique Departments
```sql
SELECT DISTINCT dep FROM employeeTable
```
**Visual Flow:**
1. Select department column
2. Highlight duplicate values
3. Fade out duplicates
4. Show only unique departments

### Example 5: Unique Name-Department Pairs
```sql
SELECT DISTINCT name, dep FROM employeeTable
```
**Concept:** DISTINCT works across all selected columns.

---

## 📊 ORDER BY - Sorting

### Example 6: Sort by Salary (Ascending)
```sql
SELECT name, salary FROM employeeTable ORDER BY salary
```
**Visual Flow:**
1. Highlight sort column
2. Animate rows sliding into sorted positions
3. Show comparison operations
4. Display final sorted table

### Example 7: Sort by Salary (Descending)
```sql
SELECT name, salary FROM employeeTable ORDER BY salary DESC
```
**Concept:** Descending order - highest values first.

### Example 8: Sort by Name Alphabetically
```sql
SELECT * FROM employeeTable ORDER BY name ASC
```
**Concept:** Alphabetical sorting on text columns.

### Example 9: Filtered + Sorted
```sql
SELECT name, salary FROM employeeTable WHERE dep = 'IT' ORDER BY salary DESC
```
**Visual Flow:**
1. Filter rows (WHERE)
2. Then sort results (ORDER BY)
3. Combined operations visualization

---

## 🔢 LIMIT - Restrict Row Count

### Example 10: Top 3 Rows
```sql
SELECT * FROM employeeTable LIMIT 3
```
**Visual Flow:**
1. Show all rows
2. Highlight first 3
3. Fade out remaining rows
4. Display limited result

### Example 11: Top 3 Highest Salaries
```sql
SELECT name, salary FROM employeeTable ORDER BY salary DESC LIMIT 3
```
**Visual Flow:**
1. Sort by salary (descending)
2. Take top 3
3. Show highest earners

### Example 12: Limit After Filter
```sql
SELECT name, dep FROM employeeTable WHERE salary > 35000 LIMIT 2
```
**Concept:** Filter first, then limit.

---

## 🎯 Combined Operations

### Example 13: DISTINCT + ORDER BY
```sql
SELECT DISTINCT dep FROM employeeTable ORDER BY dep
```
**Visual Flow:**
1. Find unique departments
2. Sort alphabetically
3. Display organized list

### Example 14: WHERE + ORDER BY + LIMIT
```sql
SELECT name, salary FROM employeeTable WHERE dep = 'Sales' ORDER BY salary DESC LIMIT 1
```
**Concept:** Find the highest-paid salesperson.

### Example 15: All Features Together
```sql
SELECT DISTINCT dep FROM employeeTable WHERE dep != 'HR' ORDER BY dep LIMIT 2
```
**Visual Flow:**
1. Filter out HR department
2. Remove duplicates
3. Sort alphabetically
4. Limit to 2 results

---

## 🧪 Test Edge Cases

### Example 16: LIMIT Larger Than Result
```sql
SELECT * FROM employeeTable WHERE salary > 100000 LIMIT 10
```
**Expected:** Shows all matching rows (fewer than 10).

### Example 17: Empty Result Set
```sql
SELECT * FROM employeeTable WHERE salary > 1000000
```
**Expected:** No rows match, empty result.

### Example 18: ORDER BY with NULL handling
```sql
SELECT name, salary FROM employeeTable ORDER BY salary
```
**Concept:** NULLs typically appear first or last.

---

## 💡 Pro Tips

### Optimization Patterns
- **LIMIT before expensive operations:** Reduces processing time
- **WHERE before ORDER BY:** Filter first, sort less data
- **DISTINCT after filtering:** Remove duplicates from smaller set

### Common Mistakes to Avoid
- ❌ `SELECT * LIMIT 10 WHERE salary > 30000` ← Wrong order!
- ✅ `SELECT * FROM table WHERE salary > 30000 LIMIT 10` ← Correct!

### Performance Considerations
- DISTINCT can be expensive on large datasets
- ORDER BY requires sorting (O(n log n))
- LIMIT helps reduce result size

---

## 🎓 Learning Path

**Beginner (Start Here):**
- Examples 1-3: Basic SELECT and WHERE

**Intermediate:**
- Examples 4-12: DISTINCT, ORDER BY, LIMIT

**Advanced:**
- Examples 13-15: Combined operations

**Expert:**
- Examples 16-18: Edge cases and optimization

---

## 🚀 Next: Try These Yourself!

1. Find all unique departments sorted alphabetically
2. Get the top 5 highest salaries
3. Find employees in IT with salary > 40000, show top 3
4. List unique departments excluding HR and Sales

Happy querying! 🎉
