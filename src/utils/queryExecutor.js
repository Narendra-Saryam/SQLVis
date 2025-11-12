export function executeQuery(query, data, allTables = {}) {
  let workingData = data;

  // Step 0: Handle JOIN if present
  if (query.join) {
    const leftTable = query.join.leftTable;
    const rightTable = query.join.rightTable;
    const leftData = allTables[leftTable] || [];
    const rightData = allTables[rightTable] || [];

    // Perform JOIN (INNER or LEFT)
    const joinedData = [];
    
    if (query.join.type === 'LEFT_JOIN') {
      // LEFT JOIN: Include all rows from left table
      for (const leftRow of leftData) {
        let matched = false;
        
        for (const rightRow of rightData) {
          if (leftRow[query.join.leftColumn] === rightRow[query.join.rightColumn]) {
            matched = true;
            // Merge rows with table prefixes
            const mergedRow = {};
            
            // Add left table columns with prefix
            Object.keys(leftRow).forEach(key => {
              mergedRow[`${leftTable}.${key}`] = leftRow[key];
              if (!(key in mergedRow)) {
                mergedRow[key] = leftRow[key];
              }
            });
            
            // Add right table columns with prefix
            Object.keys(rightRow).forEach(key => {
              mergedRow[`${rightTable}.${key}`] = rightRow[key];
              if (!(key in leftRow)) {
                mergedRow[key] = rightRow[key];
              }
            });
            
            joinedData.push(mergedRow);
          }
        }
        
        // If no match found in LEFT JOIN, add left row with null for right columns
        if (!matched) {
          const mergedRow = {};
          
          // Add left table columns
          Object.keys(leftRow).forEach(key => {
            mergedRow[`${leftTable}.${key}`] = leftRow[key];
            mergedRow[key] = leftRow[key];
          });
          
          // Add null for right table columns
          if (rightData.length > 0) {
            Object.keys(rightData[0]).forEach(key => {
              mergedRow[`${rightTable}.${key}`] = null;
              if (!(key in leftRow)) {
                mergedRow[key] = null;
              }
            });
          }
          
          joinedData.push(mergedRow);
        }
      }
    } else {
      // INNER JOIN or JOIN: Only matching rows
      for (const leftRow of leftData) {
        for (const rightRow of rightData) {
          if (leftRow[query.join.leftColumn] === rightRow[query.join.rightColumn]) {
            // Merge rows with table prefixes to avoid column name conflicts
            const mergedRow = {};
            
            // Add left table columns with prefix
            Object.keys(leftRow).forEach(key => {
              mergedRow[`${leftTable}.${key}`] = leftRow[key];
              // Also add without prefix for convenience
              if (!(key in mergedRow)) {
                mergedRow[key] = leftRow[key];
              }
            });
            
            // Add right table columns with prefix
            Object.keys(rightRow).forEach(key => {
              mergedRow[`${rightTable}.${key}`] = rightRow[key];
              // Add without prefix only if not already present
              if (!(key in leftRow)) {
                mergedRow[key] = rightRow[key];
              }
            });
            
            joinedData.push(mergedRow);
          }
        }
      }
    }
    
    workingData = joinedData;
  }

  // Step 1: Get columns
  const columns = query.columns[0] === '*' 
    ? Object.keys(workingData[0] || {}) 
    : query.columns;

  // Step 2: Filter rows based on WHERE clause
  let filteredData = workingData;
  if (query.where) {
    filteredData = workingData.filter(row => {
      const cellValue = row[query.where.column];
      const targetValue = query.where.value;

      // Convert both to numbers if applicable
      const numericCell = typeof cellValue === 'number' ? cellValue : parseFloat(String(cellValue));
      const numericTarget = typeof targetValue === 'number' ? targetValue : parseFloat(String(targetValue));

      const useNumeric = !isNaN(numericCell) && !isNaN(numericTarget);
      const compareA = useNumeric ? numericCell : String(cellValue);
      const compareB = useNumeric ? numericTarget : String(targetValue);

      switch (query.where.operator) {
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
    });
  }

  // Step 3: Handle GROUP BY and Aggregates
  if (query.hasAggregates) {
    let result;
    
    if (query.groupBy) {
      // GROUP BY with aggregates
      const groups = {};
      
      // Group rows
      filteredData.forEach(row => {
        const groupKey = query.groupBy.map(col => {
          // Handle both simple column names and table-qualified names
          const value = row[col] !== undefined ? row[col] : 
                       Object.keys(row).find(key => key.endsWith(`.${col}`)) ? 
                       row[Object.keys(row).find(key => key.endsWith(`.${col}`))] : null;
          return value;
        }).join('|');
        if (!groups[groupKey]) {
          groups[groupKey] = [];
        }
        groups[groupKey].push(row);
      });
      
      // Calculate aggregates for each group
      result = Object.entries(groups).map(([groupKey, groupRows]) => {
        const resultRow = {};
        
        // Add GROUP BY columns in order they appear in SELECT
        query.groupBy.forEach((col, idx) => {
          const groupValue = groupKey.split('|')[idx];
          // Convert back to number if it was originally a number
          const numValue = parseFloat(groupValue);
          resultRow[col] = !isNaN(numValue) && groupValue === String(numValue) ? numValue : groupValue;
        });
        
        // Calculate each aggregate
        query.aggregates.forEach(agg => {
          const displayName = agg.alias || `${agg.function}(${agg.column})`;
          resultRow[displayName] = calculateAggregate(agg.function, agg.column, groupRows);
        });
        
        return resultRow;
      });
      
      // Early return for aggregates
      if (query.limit !== undefined && query.limit > 0) {
        result = result.slice(0, query.limit);
      }
      return result;
    } else {
      // Aggregates without GROUP BY (single result row)
      const resultRow = {};
      
      query.aggregates.forEach(agg => {
        const displayName = agg.alias || `${agg.function}(${agg.column})`;
        resultRow[displayName] = calculateAggregate(agg.function, agg.column, filteredData);
      });
      
      return [resultRow];
    }
  }

  // Step 4: Apply ORDER BY if specified (for non-aggregate queries)
  if (query.orderBy) {
    filteredData = [...filteredData].sort((a, b) => {
      const colName = query.orderBy.column;
      let valA = a[colName];
      let valB = b[colName];

      // Convert to numbers if both are numeric
      const numA = typeof valA === 'number' ? valA : parseFloat(String(valA));
      const numB = typeof valB === 'number' ? valB : parseFloat(String(valB));

      if (!isNaN(numA) && !isNaN(numB)) {
        valA = numA;
        valB = numB;
      } else {
        valA = String(valA);
        valB = String(valB);
      }

      let comparison = 0;
      if (valA < valB) comparison = -1;
      if (valA > valB) comparison = 1;

      // Apply direction
      return query.orderBy.direction === 'DESC' ? -comparison : comparison;
    });
  }

  // Step 5: Project only selected columns
  let result = filteredData.map(row => {
    const projectedRow = {};
    columns.forEach(col => {
      // Handle both qualified names (table.column) and simple names
      if (col in row) {
        // Direct match
        const lastDotIndex = col.lastIndexOf('.');
        const displayName = lastDotIndex >= 0 ? col.substring(lastDotIndex + 1) : col;
        projectedRow[displayName] = row[col];
      } else {
        // Try to find with any table prefix
        const possibleKey = Object.keys(row).find(key => 
          key === col || key.endsWith(`.${col}`)
        );
        if (possibleKey) {
          const lastDotIndex = col.lastIndexOf('.');
          const displayName = lastDotIndex >= 0 ? col.substring(lastDotIndex + 1) : col;
          projectedRow[displayName] = row[possibleKey];
        }
      }
    });
    return projectedRow;
  });

  // Step 6: Apply DISTINCT if specified
  if (query.distinct) {
    const seen = new Set();
    result = result.filter(row => {
      const key = JSON.stringify(row);
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  // Step 7: Apply LIMIT if specified
  if (query.limit !== undefined && query.limit > 0) {
    result = result.slice(0, query.limit);
  }

  return result;
}

// Helper function to calculate aggregates
function calculateAggregate(func, column, rows) {
  if (rows.length === 0) {
    return func === 'COUNT' ? 0 : null;
  }

  // Helper to get column value from row (handles table-qualified names)
  const getColumnValue = (row, col) => {
    if (row[col] !== undefined) return row[col];
    // Try to find with table prefix
    const qualifiedKey = Object.keys(row).find(key => key.endsWith(`.${col}`));
    return qualifiedKey ? row[qualifiedKey] : null;
  };

  switch (func) {
    case 'COUNT':
      if (column === '*') {
        return rows.length;
      }
      // Count non-null values
      return rows.filter(row => getColumnValue(row, column) != null).length;
    
    case 'SUM':
      return rows.reduce((sum, row) => {
        const val = parseFloat(getColumnValue(row, column));
        return sum + (isNaN(val) ? 0 : val);
      }, 0);
    
    case 'AVG':
      const values = rows.map(row => parseFloat(getColumnValue(row, column))).filter(v => !isNaN(v));
      if (values.length === 0) return null;
      const sum = values.reduce((acc, val) => acc + val, 0);
      return Math.round((sum / values.length) * 100) / 100; // Round to 2 decimal places
    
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
