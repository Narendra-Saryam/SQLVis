# JOIN Query Examples

## Sample Data Setup

### Table 1: employee_with_dept_id
Upload the `public/employee_with_dept_id.csv` file as **Table 1**

### Table 2: department
Upload the `public/department.csv` file as **Table 2**

## Example JOIN Query

```sql
SELECT * FROM employee_with_dept_id JOIN department ON employee_with_dept_id.dept_id = department.dept_id
```

This query will:
1. Show both tables
2. Highlight the join columns (dept_id in both tables)
3. Animate through each matching row pair
4. Show the final joined result

## What the Animation Shows

### Step 1: Table Scan
- Both tables are displayed
- Description: "Preparing to JOIN tables: employee_with_dept_id and department"

### Step 2: Join Columns
- The join columns (dept_id) are highlighted in both tables
- Description: "JOIN ON employee_with_dept_id.dept_id = department.dept_id"

### Step 3-N: Matching Rows
- Each matching row pair is highlighted
- Description shows the matching values
- Example: "Matching: employee_with_dept_id[1].dept_id = 101 ↔ department[1].dept_id = 101"

### Final Step: Result
- Shows the count of joined rows
- Description: "JOIN complete: X matching rows combined"

## Notes

- Make sure both CSV files are uploaded before running the JOIN query
- Table names in the query should match the CSV filenames (without .csv extension)
- The animation will show row-by-row matching in both tables
