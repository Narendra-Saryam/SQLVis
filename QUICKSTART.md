# 🚀 Quick Start Guide

## Get Started in 3 Steps!

### 1️⃣ Start the Server
The development server is already running at:
**http://localhost:3000** 🎉

If you need to restart it:
```bash
npm run dev
```

### 2️⃣ Run Your First Query
The example query is already loaded in the editor:
```sql
SELECT name, dep 
FROM employeeTable 
WHERE salary >= 30000
```

Click the green **"▶ Run Query"** button!

### 3️⃣ Watch the Magic! ✨
The animation will show you:
- 📊 **Table Scan** - Full table highlights
- 📋 **Column Selection** - Selected columns glow
- 🔍 **Filter Evaluation** - WHERE clause in action
- ✅ **Row Processing** - Each row evaluated
- 🎯 **Final Results** - Filtered output appears

---

## 🎮 Controls

| Button | Action |
|--------|--------|
| ⏵ Play | Auto-advance through steps |
| ⏸ Pause | Stop the animation |
| ⏭ Next | Go to next step |
| ⏮ Previous | Go back one step |
| 🔁 Reset | Start from beginning |
| 0.5x / 1x / 2x | Animation speed |

---

## 💡 Try These Queries

### All employees
```sql
SELECT * FROM employeeTable
```

### Engineering team
```sql
SELECT name, salary FROM employeeTable WHERE dep = 'Engineering'
```

### High earners
```sql
SELECT name, dep FROM employeeTable WHERE salary > 40000
```

---

## 📤 Upload Your Own Data

1. Click **"Upload CSV"** button
2. Select any CSV file with headers
3. Write queries against your data!

**Sample CSV format:**
```csv
id,name,dep,salary
1,Alice,Engineering,45000
2,Bob,Sales,28000
```

---

## 📥 Export Results

After a query completes:
1. Scroll to the **Query Result** section
2. Click **"Export CSV"** button
3. Save your filtered data!

---

## 🎯 What Makes This Special?

✅ **No Database Required** - Pure client-side execution  
✅ **Visual Learning** - See how SQL actually works  
✅ **Interactive** - Control the pace of learning  
✅ **Accessible** - Built with screen readers in mind  
✅ **Modern** - Built with Next.js 15 & React 19  

---

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Kill the process and restart
npm run dev
```

### Dependencies Missing?
```bash
npm install
```

### Build Errors?
```bash
npm run build
```

---

## 📚 Learn More

- **README.md** - Full documentation
- **PROJECT_SUMMARY.md** - Complete feature list
- **app/components/** - Component implementations
- **utils/** - SQL parsing and execution logic

---

## 🎓 Educational Use

Perfect for:
- SQL beginners learning query execution
- Database courses and workshops
- Self-paced learning
- Teaching SQL concepts visually
- Understanding query performance

---

## 🎉 Have Fun Learning SQL!

Your visualizer is ready to help you understand SQL queries like never before!

**Happy querying!** 🚀✨
