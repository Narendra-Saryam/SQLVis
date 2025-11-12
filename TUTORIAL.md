# Quick Start Tutorial - SQL Visualizer

Learn SQL step-by-step with interactive animations!

## 🎬 Getting Started (2 minutes)

### Step 1: Launch the App
```bash
npm run dev
```
Open [http://localhost:3001](http://localhost:3001)

### Step 2: Try Your First Query
The app loads with a default query:
```sql
SELECT name, dep FROM employeeTable WHERE salary >= 30000
```

Click **"Run Query"** button (or press Ctrl+Enter) and watch the magic! ✨

---

## 📖 Tutorial: Understanding the Animation

### What You'll See:

#### 1. **Table Scan** (Purple glow)
The entire table lights up - SQL is loading the data.

#### 2. **Column Selection** (Column highlights)
The columns you selected (`name`, `dep`) get highlighted.

#### 3. **WHERE Clause** (Predicate evaluation)
The `salary` column highlights - this is what we're checking.

#### 4. **Row-by-Row Evaluation** (Pass/Fail)
Watch each row:
- ✅ **Alice (45000)**: salary >= 30000? → **PASS** (row stays)
- ❌ **Bob (28000)**: salary >= 30000? → **FAIL** (row fades out)
- ✅ **Charlie (30000)**: salary >= 30000? → **PASS** (row stays)

#### 5. **Result Building** (Final output)
Matching rows appear in the result table below.

---

## 🎮 Interactive Controls

### Playback Buttons
- ⏮️ **Previous**: Go back one step
- ⏯️ **Play/Pause**: Auto-play animation
- ⏭️ **Next**: Advance one step
- 🔄 **Reset**: Start over

### Speed Control
- **0.5x**: Slow motion (for complex queries)
- **1x**: Normal speed
- **2x**: Fast forward

---

## 📚 5-Minute Learning Path

### Lesson 1: Basic SELECT (30 seconds)
```sql
SELECT * FROM employeeTable
```
**Learn:** Table scanning, selecting all columns

---

### Lesson 2: Column Selection (30 seconds)
```sql
SELECT name, salary FROM employeeTable
```
**Learn:** Projection - choosing specific columns

---

### Lesson 3: WHERE Filtering (1 minute)
```sql
SELECT name FROM employeeTable WHERE dep = 'IT'
```
**Learn:** Row filtering, string comparison

---

### Lesson 4: DISTINCT (1 minute)
```sql
SELECT DISTINCT dep FROM employeeTable
```
**Learn:** Removing duplicate values

**Animation Flow:**
1. Select `dep` column
2. Highlight duplicate "Sales" rows
3. Fade out duplicates
4. Show unique departments: Engineering, Sales, HR

---

### Lesson 5: ORDER BY (1 minute)
```sql
SELECT name, salary FROM employeeTable ORDER BY salary DESC
```
**Learn:** Sorting data

**Animation Flow:**
1. Highlight `salary` column (sort key)
2. Rows slide into sorted positions
3. Highest salary appears first

---

### Lesson 6: LIMIT (1 minute)
```sql
SELECT * FROM employeeTable LIMIT 3
```
**Learn:** Restricting result count

**Animation Flow:**
1. Show all rows
2. Highlight first 3 rows
3. Fade out rows 4-6
4. Display limited result

---

## 🎯 Challenge Queries (Try These!)

### Challenge 1: Top Earners
```sql
SELECT name, salary FROM employeeTable ORDER BY salary DESC LIMIT 3
```
**Goal:** Find the 3 highest-paid employees

**Expected Result:**
1. Evan - $52,000
2. Alice - $45,000
3. Charlie - $30,000

---

### Challenge 2: Unique Departments (Sorted)
```sql
SELECT DISTINCT dep FROM employeeTable ORDER BY dep
```
**Goal:** List all departments alphabetically

**Expected Result:**
- Engineering
- HR
- Sales

---

### Challenge 3: Filtered + Sorted + Limited
```sql
SELECT name, salary FROM employeeTable 
WHERE dep = 'Sales' 
ORDER BY salary DESC 
LIMIT 1
```
**Goal:** Find the highest-paid salesperson

**Expected Result:**
- Evan - $52,000

---

### Challenge 4: Advanced Filtering
```sql
SELECT DISTINCT dep FROM employeeTable 
WHERE dep != 'HR' 
ORDER BY dep 
LIMIT 2
```
**Goal:** Get 2 departments (excluding HR), sorted

**Expected Result:**
- Engineering
- Sales

---

## 🧪 Experiment Mode

### Try Different Operators

**Greater than:**
```sql
SELECT name FROM employeeTable WHERE salary > 40000
```

**Less than or equal:**
```sql
SELECT name FROM employeeTable WHERE salary <= 30000
```

**Not equal:**
```sql
SELECT name FROM employeeTable WHERE dep != 'Sales'
```

---

## 📂 Upload Your Own Data

### Step 1: Prepare CSV
Create a file `mydata.csv`:
```csv
id,product,category,price
1,Laptop,Electronics,999
2,Mouse,Electronics,25
3,Desk,Furniture,350
4,Chair,Furniture,200
5,Monitor,Electronics,400
```

### Step 2: Upload
1. Click **"Upload CSV"** button
2. Select your file
3. The table will update

### Step 3: Query
```sql
SELECT product, price FROM mydata WHERE category = 'Electronics' ORDER BY price DESC
```

---

## 🎨 Understanding Colors

### Dark Purple Theme
- **Purple-800**: Table headers, column headers
- **Purple-400**: Highlighted/active cells
- **Purple-100**: Row numbers
- **Purple-50**: Alternating row background
- **Green**: Passing WHERE conditions
- **Red/Gray**: Failing WHERE conditions (fade out)

### Animation Colors
- **Glow**: Purple pulse for active elements
- **Highlight**: Purple-400 for focused cells
- **Fade**: Opacity reduction for filtered rows

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Enter` / `Cmd+Enter` | Run query |
| `Space` | Play/Pause |
| `←` / `→` | Previous/Next step |
| `R` | Reset animation |

---

## 🐛 Troubleshooting

### Query Not Running?
- ✅ Check syntax: `SELECT ... FROM ... WHERE ...`
- ✅ Ensure column names exist in data
- ✅ Use single quotes for strings: `WHERE dep = 'IT'`

### Animation Too Fast?
- Use **0.5x speed** for slow motion
- Click **Pause** to stop at current step
- Use **Previous/Next** for manual control

### Can't See All Data?
- Scroll within the data grid
- Result table shows final output
- Upload CSV must have headers

---

## 📖 What's Next?

### Level Up Your SQL
1. Master all 6 basic features (SELECT, WHERE, DISTINCT, ORDER BY, LIMIT)
2. Combine operations (see Challenge #4 above)
3. Try with your own datasets

### Advanced Features (Coming Soon)
- **GROUP BY**: Aggregate data by categories
- **JOIN**: Combine multiple tables
- **Subqueries**: Nested queries
- **Window Functions**: Running totals, ranks

### Learn More
- 📚 [Full Examples](./EXAMPLES.md) - 18+ query patterns
- 🗺️ [Roadmap](./ROADMAP.md) - Future features
- 🔧 [Implementation Guide](./IMPLEMENTATION.md) - Build your own features

---

## 💡 Pro Tips

### 1. Use Examples Button
Click **"Examples"** in the query editor for quick-load patterns.

### 2. Read Step Captions
The narration box explains what's happening at each step.

### 3. Export Results
Click **"Export CSV"** on result table to save output.

### 4. Compare Queries
Run two queries back-to-back to see differences:
- With vs without `DISTINCT`
- `ASC` vs `DESC` ordering
- Different `LIMIT` values

### 5. Learn by Breaking Things
Try invalid queries to understand error messages:
```sql
SELECT name FROM nonexistentTable  -- Table not found
SELECT * FROM employeeTable WHERE  -- Incomplete WHERE
```

---

## 🎓 Learning Outcomes

After completing this tutorial, you should understand:

✅ How SQL scans tables
✅ How column selection works (projection)
✅ How WHERE filters rows (selection)
✅ How DISTINCT removes duplicates
✅ How ORDER BY sorts results
✅ How LIMIT restricts output
✅ How to combine multiple operations
✅ The order of SQL execution

---

## 🚀 Ready to Explore?

Start with the default query and click **Run Query**!

Then try the challenges, upload your data, and experiment with different combinations.

**Remember:** The best way to learn SQL is by doing. This visualizer lets you *see* what happens - use it to build intuition!

---

**Happy querying!** 🎉

Need help? Check the [README.md](./README.md) or open an issue on GitHub.
