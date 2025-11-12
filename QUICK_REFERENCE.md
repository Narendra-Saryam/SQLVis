# Quick Reference: Multi-Table Upload

## 🚀 Quick Start (30 seconds)

### 1. Upload Table 1 (Primary)
```
Click: [📊 Upload Table 1]
Select: employee_with_dept_id.csv
```

### 2. Upload Table 2 (Secondary)  
```
Click: [📋 Upload Table 2]
Select: department.csv
```

### 3. Verify Tables Loaded
```
✓ employee_with_dept_id (6 rows)
✓ department (5 rows)
```

### 4. Query Either Table
```sql
SELECT * FROM employee_with_dept_id LIMIT 3
```

---

## 📂 Sample Files (Included)

### `public/employee_with_dept_id.csv`
- 6 employees with department IDs
- Columns: id, name, dept_id, salary

### `public/department.csv`
- 5 departments
- Columns: id, dept_name, location, manager

---

## 🎯 Common Use Cases

### Query Primary Table
```sql
SELECT name, salary FROM employee_with_dept_id WHERE salary > 40000
```

### Query Secondary Table
```sql
SELECT dept_name FROM department ORDER BY dept_name
```

### Check Table Exists
Look for table name in "Loaded Tables" section

---

## ⚡ Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Run query | `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac) |
| Play animation | `Space` |
| Next step | `→` |
| Previous step | `←` |
| Reset | `R` |

---

## 💡 Pro Tips

1. **File naming**: Filename becomes table name (minus `.csv`)
2. **Upload order**: Upload primary table first
3. **Reupload**: Upload again to replace table
4. **Multiple uploads**: Can upload same file with different names

---

## 🔗 Preparing for JOINs

### Setup Foreign Key Relationship
```
employee.dept_id  →  department.id
```

### Future JOIN Query (Phase 3)
```sql
SELECT e.name, d.dept_name, e.salary
FROM employee_with_dept_id e
INNER JOIN department d ON e.dept_id = d.id
WHERE e.salary > 40000
```

---

## 🐛 Troubleshooting

### "Table not found" error?
- Check "Loaded Tables" for exact table name
- Table name = filename without `.csv`
- Names are case-sensitive

### Table not showing?
- Refresh page and re-upload
- Check CSV has header row
- Verify CSV is properly formatted

### Want to clear tables?
- Refresh the page
- Or upload new files to replace

---

## 📚 Learn More

- **Full Guide**: `JOIN_GUIDE.md`
- **Implementation**: `IMPLEMENTATION.md`
- **Examples**: `EXAMPLES.md`

---

**Version**: 1.2.0 | **Feature**: Multi-Table Upload ✅ Complete
