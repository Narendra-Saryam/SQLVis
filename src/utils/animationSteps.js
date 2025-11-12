export function generateExecutionSteps(query, data, allTables = {}) {
  const steps = [];
  let stepId = 0;

  // Handle aggregate queries
  if (query.hasAggregates) {
    steps.push({
      id: stepId++,
      type: 'aggregate-start',
      description: `📊 Starting aggregate query: ${query.aggregates.map(a => `${a.function}(${a.column})`).join(', ')}`,
      duration: 500,
    });

    if (query.groupBy) {
      steps.push({
        id: stepId++,
        type: 'group-by',
        description: `🔍 Step 1: Identifying grouping column${query.groupBy.length > 1 ? 's' : ''}: ${query.groupBy.join(', ')}`,
        highlightColumns: query.groupBy,
        duration: 800,
      });

      // Show grouping process with actual values
      const groups = {};
      const groupDetails = {};
      
      data.forEach((row, idx) => {
        const groupKey = query.groupBy.map(col => row[col]).join('|');
        if (!groups[groupKey]) {
          groups[groupKey] = [];
          groupDetails[groupKey] = query.groupBy.map(col => `${col}=${row[col]}`).join(', ');
        }
        groups[groupKey].push({ idx, row });
      });

      Object.entries(groups).forEach(([groupKey, groupData], groupIdx) => {
        const indices = groupData.map(g => g.idx);
        const rows = groupData.map(g => g.row);
        
        // Show which rows belong to this group
        steps.push({
          id: stepId++,
          type: 'group-rows',
          description: `📦 Group ${groupIdx + 1}: ${groupDetails[groupKey]} → Found ${indices.length} row${indices.length !== 1 ? 's' : ''}`,
          highlightRows: indices,
          highlightColumns: query.groupBy,
          duration: 600,
        });
        
        // Calculate and show each aggregate for this group
        query.aggregates.forEach(agg => {
          const aggResult = calculateAggregateForGroup(agg.function, agg.column, rows);
          const columnValues = agg.column !== '*' 
            ? rows.map(r => r[agg.column]).join(', ')
            : `${rows.length} rows`;
          
          steps.push({
            id: stepId++,
            type: 'calculate-group-aggregate',
            description: `   ➜ ${agg.function}(${agg.column}): [${agg.column !== '*' ? columnValues : columnValues}] = ${aggResult}`,
            highlightRows: indices,
            highlightColumns: agg.column !== '*' ? [agg.column] : [],
            duration: 700,
          });
        });
      });

      steps.push({
        id: stepId++,
        type: 'calculate-aggregates',
        description: `✅ Grouped ${data.length} rows into ${Object.keys(groups).length} group${Object.keys(groups).length !== 1 ? 's' : ''}, aggregates calculated`,
        duration: 800,
      });
    } else {
      // Aggregates without GROUP BY
      steps.push({
        id: stepId++,
        type: 'scan-all',
        description: `🔍 Scanning all ${data.length} rows (no grouping)`,
        highlightRows: data.map((_, idx) => idx),
        duration: 800,
      });

      query.aggregates.forEach(agg => {
        const aggResult = calculateAggregateForGroup(agg.function, agg.column, data);
        const columnValues = agg.column !== '*' 
          ? data.map(row => row[agg.column]).filter(v => v != null).join(', ')
          : `${data.length} rows`;
          
        steps.push({
          id: stepId++,
          type: 'calculate-aggregate',
          description: `🧮 ${agg.function}(${agg.column}): Processing [${columnValues}] = ${aggResult}`,
          highlightColumns: agg.column !== '*' ? [agg.column] : [],
          duration: 600,
        });
      });
    }

    steps.push({
      id: stepId++,
      type: 'aggregate-complete',
      description: `✨ Aggregate calculation complete - Final result ready`,
      duration: 500,
    });

    return steps;
  }

  // Handle JOIN operations
  if (query.join) {
    const joinTypeName = query.join.type.replace('_', ' ');
    
    // Step 0: Show both tables
    steps.push({
      id: stepId++,
      type: 'join-tables-scan',
      description: `Preparing to ${joinTypeName} tables: ${query.join.leftTable} and ${query.join.rightTable}`,
      joinTables: [query.join.leftTable, query.join.rightTable],
      duration: 500,
    });

    // Step 1: Highlight join columns
    steps.push({
      id: stepId++,
      type: 'join-columns',
      description: `${joinTypeName} ON ${query.join.leftTable}.${query.join.leftColumn} = ${query.join.rightTable}.${query.join.rightColumn}`,
      joinTables: [query.join.leftTable, query.join.rightTable],
      leftHighlightColumns: [query.join.leftColumn],
      rightHighlightColumns: [query.join.rightColumn],
      duration: 800,
    });

    // Step 2: Show matching process
    const leftData = allTables[query.join.leftTable] || [];
    const rightData = allTables[query.join.rightTable] || [];
    
    let matchCount = 0;
    
    if (query.join.type === 'LEFT_JOIN') {
      // LEFT JOIN: Show all left rows, matching or not
      leftData.forEach((leftRow, leftIdx) => {
        let foundMatch = false;
        
        rightData.forEach((rightRow, rightIdx) => {
          if (leftRow[query.join.leftColumn] === rightRow[query.join.rightColumn]) {
            foundMatch = true;
            matchCount++;
            steps.push({
              id: stepId++,
              type: 'join-match',
              description: `✓ Match: ${query.join.leftTable}[${leftIdx + 1}].${query.join.leftColumn} = ${leftRow[query.join.leftColumn]} ↔ ${query.join.rightTable}[${rightIdx + 1}].${query.join.rightColumn} = ${rightRow[query.join.rightColumn]}`,
              joinTables: [query.join.leftTable, query.join.rightTable],
              leftHighlightRows: [leftIdx],
              rightHighlightRows: [rightIdx],
              leftHighlightColumns: [query.join.leftColumn],
              rightHighlightColumns: [query.join.rightColumn],
              duration: 700,
            });
          }
        });
        
        // If no match found, show as unmatched (still included in LEFT JOIN)
        if (!foundMatch) {
          steps.push({
            id: stepId++,
            type: 'join-no-match',
            description: `✗ No match for ${query.join.leftTable}[${leftIdx + 1}].${query.join.leftColumn} = ${leftRow[query.join.leftColumn]} (included with NULL values)`,
            joinTables: [query.join.leftTable, query.join.rightTable],
            leftHighlightRows: [leftIdx],
            rightHighlightRows: [],
            leftHighlightColumns: [query.join.leftColumn],
            rightHighlightColumns: [query.join.rightColumn],
            duration: 700,
          });
        }
      });
    } else {
      // INNER JOIN: Only show matching rows
      leftData.forEach((leftRow, leftIdx) => {
        rightData.forEach((rightRow, rightIdx) => {
          if (leftRow[query.join.leftColumn] === rightRow[query.join.rightColumn]) {
            matchCount++;
            steps.push({
              id: stepId++,
              type: 'join-match',
              description: `Matching: ${query.join.leftTable}[${leftIdx + 1}].${query.join.leftColumn} = ${leftRow[query.join.leftColumn]} ↔ ${query.join.rightTable}[${rightIdx + 1}].${query.join.rightColumn} = ${rightRow[query.join.rightColumn]}`,
              joinTables: [query.join.leftTable, query.join.rightTable],
              leftHighlightRows: [leftIdx],
              rightHighlightRows: [rightIdx],
              leftHighlightColumns: [query.join.leftColumn],
              rightHighlightColumns: [query.join.rightColumn],
              duration: 700,
            });
          }
        });
      });
    }

    // Step 3: Show joined result count
    const totalLeftRows = leftData.length;
    const resultDescription = query.join.type === 'LEFT_JOIN'
      ? `${joinTypeName} complete: ${totalLeftRows} row${totalLeftRows !== 1 ? 's' : ''} (${matchCount} matched, ${totalLeftRows - matchCount} with NULL)`
      : `${joinTypeName} complete: ${matchCount} matching row${matchCount !== 1 ? 's' : ''} combined`;
    
    steps.push({
      id: stepId++,
      type: 'join-complete',
      description: resultDescription,
      duration: 500,
    });

    // Continue with the joined data
    data = performJoin(allTables[query.join.leftTable], allTables[query.join.rightTable], query.join);
  } else {
    // Step 0: Table scan - highlight entire table
    steps.push({
      id: stepId++,
      type: 'table-scan',
      description: `📋 Reading from table: ${query.table} (${data.length} rows)`,
      duration: 400,
    });
  }

  // Step 1: Column selection - highlight selected columns
  const columns = query.columns[0] === '*' 
    ? Object.keys(data[0] || {}) 
    : query.columns;
  
  steps.push({
    id: stepId++,
    type: 'column-select',
    description: `🎯 Selecting columns: ${columns.join(', ')}`,
    highlightColumns: columns,
    duration: 300,
  });

  // Step 2: If WHERE clause exists, highlight predicate column
  if (query.where) {
    steps.push({
      id: stepId++,
      type: 'predicate',
      description: `🔍 Filter condition: WHERE ${query.where.column} ${query.where.operator} ${query.where.value}`,
      highlightColumns: [query.where.column],
      duration: 300,
    });

    // Step 3+: Row-by-row evaluation
    data.forEach((row, index) => {
      const result = evaluateCondition(row, query.where);
      const actualValue = row[query.where.column];
      steps.push({
        id: stepId++,
        type: 'row-evaluate',
        description: `   Row ${index + 1}: ${query.where.column} = ${actualValue} ${query.where.operator} ${query.where.value} → ${result ? '✓ PASS (included)' : '✗ FAIL (excluded)'}`,
        evaluatingRow: index,
        predicateResult: result,
        highlightColumns: result ? columns : [],
        duration: 600,
      });
    });
  }

  // Get filtered rows
  const matchingRows = query.where 
    ? data
        .map((row, index) => ({ row, index }))
        .filter(({ row }) => evaluateCondition(row, query.where))
        .map(({ index }) => index)
    : data.map((_, index) => index);

  // ORDER BY visualization
  if (query.orderBy) {
    steps.push({
      id: stepId++,
      type: 'order-by',
      description: `📊 Sorting ${matchingRows.length} rows by ${query.orderBy.column} in ${query.orderBy.direction} order`,
      highlightColumns: [query.orderBy.column],
      duration: 800,
    });

    // Show sorting animation
    steps.push({
      id: stepId++,
      type: 'sorting',
      description: `   ↕️ Reordering rows based on ${query.orderBy.column} values`,
      highlightRows: matchingRows,
      highlightColumns: [query.orderBy.column],
      duration: 1000,
    });
  }

  // DISTINCT visualization
  if (query.distinct) {
    steps.push({
      id: stepId++,
      type: 'distinct',
      description: `🔄 Removing duplicate rows (keeping unique values only)`,
      highlightRows: matchingRows,
      highlightColumns: columns,
      duration: 800,
    });
  }

  // LIMIT visualization
  if (query.limit !== undefined) {
    const totalRows = matchingRows.length;
    steps.push({
      id: stepId++,
      type: 'limit',
      description: `✂️ LIMIT: Taking first ${query.limit} row${query.limit !== 1 ? 's' : ''} from ${totalRows} total`,
      highlightRows: matchingRows.slice(0, query.limit),
      highlightColumns: columns,
      duration: 600,
    });
  }

  // Final step: Build result
  const finalCount = query.limit !== undefined 
    ? Math.min(matchingRows.length, query.limit)
    : matchingRows.length;

  steps.push({
    id: stepId++,
    type: 'result-build',
    description: `✅ Query complete: Returning ${finalCount} row${finalCount !== 1 ? 's' : ''}`,
    highlightRows: query.limit !== undefined ? matchingRows.slice(0, query.limit) : matchingRows,
    highlightColumns: columns,
    duration: 400,
  });

  return steps;
}

function evaluateCondition(row, where) {
  const cellValue = row[where.column];
  const targetValue = where.value;

  // Convert both to numbers if applicable
  const numericCell = typeof cellValue === 'number' ? cellValue : parseFloat(String(cellValue));
  const numericTarget = typeof targetValue === 'number' ? targetValue : parseFloat(String(targetValue));

  const useNumeric = !isNaN(numericCell) && !isNaN(numericTarget);

  const compareA = useNumeric ? numericCell : String(cellValue);
  const compareB = useNumeric ? numericTarget : String(targetValue);

  switch (where.operator) {
    case '>=':
      return compareA >= compareB;
    case '<=':
      return compareA <= compareB;
    case '>':
      return compareA > compareB;
    case '<':
      return compareA < compareB;
    case '=':
      return compareA === compareB;
    case '!=':
      return compareA !== compareB;
    default:
      return false;
  }
}

function performJoin(leftData, rightData, joinConfig) {
  const joinedData = [];
  
  if (joinConfig.type === 'LEFT_JOIN') {
    // LEFT JOIN: Include all left rows
    for (const leftRow of leftData) {
      let matched = false;
      
      for (const rightRow of rightData) {
        if (leftRow[joinConfig.leftColumn] === rightRow[joinConfig.rightColumn]) {
          matched = true;
          const mergedRow = {};
          
          // Add left table columns with prefix
          Object.keys(leftRow).forEach(key => {
            mergedRow[`${joinConfig.leftTable}.${key}`] = leftRow[key];
            if (!(key in mergedRow)) {
              mergedRow[key] = leftRow[key];
            }
          });
          
          // Add right table columns with prefix
          Object.keys(rightRow).forEach(key => {
            mergedRow[`${joinConfig.rightTable}.${key}`] = rightRow[key];
            if (!(key in leftRow)) {
              mergedRow[key] = rightRow[key];
            }
          });
          
          joinedData.push(mergedRow);
        }
      }
      
      // If no match, add left row with NULL for right columns
      if (!matched) {
        const mergedRow = {};
        
        Object.keys(leftRow).forEach(key => {
          mergedRow[`${joinConfig.leftTable}.${key}`] = leftRow[key];
          mergedRow[key] = leftRow[key];
        });
        
        // Add NULL for right table columns
        if (rightData.length > 0) {
          Object.keys(rightData[0]).forEach(key => {
            mergedRow[`${joinConfig.rightTable}.${key}`] = null;
            if (!(key in leftRow)) {
              mergedRow[key] = null;
            }
          });
        }
        
        joinedData.push(mergedRow);
      }
    }
  } else {
    // INNER JOIN: Only matching rows
    for (const leftRow of leftData) {
      for (const rightRow of rightData) {
        if (leftRow[joinConfig.leftColumn] === rightRow[joinConfig.rightColumn]) {
          const mergedRow = {};
          
          // Add left table columns with prefix
          Object.keys(leftRow).forEach(key => {
            mergedRow[`${joinConfig.leftTable}.${key}`] = leftRow[key];
            if (!(key in mergedRow)) {
              mergedRow[key] = leftRow[key];
            }
          });
          
          // Add right table columns with prefix
          Object.keys(rightRow).forEach(key => {
            mergedRow[`${joinConfig.rightTable}.${key}`] = rightRow[key];
            if (!(key in leftRow)) {
              mergedRow[key] = rightRow[key];
            }
          });
          
          joinedData.push(mergedRow);
        }
      }
    }
  }
  
  return joinedData;
}

// Helper function to calculate aggregates for animation display
function calculateAggregateForGroup(func, column, rows) {
  if (rows.length === 0) {
    return func === 'COUNT' ? 0 : null;
  }

  const getColumnValue = (row, col) => {
    if (row[col] !== undefined) return row[col];
    const qualifiedKey = Object.keys(row).find(key => key.endsWith(`.${col}`));
    return qualifiedKey ? row[qualifiedKey] : null;
  };

  switch (func) {
    case 'COUNT':
      if (column === '*') {
        return rows.length;
      }
      return rows.filter(row => getColumnValue(row, column) != null).length;
    
    case 'SUM':
      const sum = rows.reduce((acc, row) => {
        const val = parseFloat(getColumnValue(row, column));
        return acc + (isNaN(val) ? 0 : val);
      }, 0);
      return Math.round(sum * 100) / 100;
    
    case 'AVG':
      const values = rows.map(row => parseFloat(getColumnValue(row, column))).filter(v => !isNaN(v));
      if (values.length === 0) return null;
      const avg = values.reduce((acc, val) => acc + val, 0) / values.length;
      return Math.round(avg * 100) / 100;
    
    case 'MIN':
      const minValues = rows.map(row => {
        const val = getColumnValue(row, column);
        const numVal = parseFloat(val);
        return isNaN(numVal) ? val : numVal;
      }).filter(v => v != null);
      if (minValues.length === 0) return null;
      return Math.min(...minValues);
    
    case 'MAX':
      const maxValues = rows.map(row => {
        const val = getColumnValue(row, column);
        const numVal = parseFloat(val);
        return isNaN(numVal) ? val : numVal;
      }).filter(v => v != null);
      if (maxValues.length === 0) return null;
      return Math.max(...maxValues);
    
    default:
      return null;
  }
}
