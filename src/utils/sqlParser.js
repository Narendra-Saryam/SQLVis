// Simple SQL parser for basic SELECT ... FROM ... WHERE ... queries

export function parseSQL(query) {
  try {
    // Remove extra whitespace and convert to uppercase for parsing
    const normalizedQuery = query.trim().replace(/\s+/g, ' ');
    const upperQuery = normalizedQuery.toUpperCase();

    // Check if it's a SELECT query
    if (!upperQuery.startsWith('SELECT')) {
      throw new Error('Only SELECT queries are supported');
    }

    // Check for DISTINCT
    const distinct = /SELECT\s+DISTINCT/i.test(normalizedQuery);

    // Extract SELECT columns
    const selectMatch = normalizedQuery.match(/SELECT(?:\s+DISTINCT)?\s+(.*?)\s+FROM/i);
    if (!selectMatch) {
      throw new Error('Invalid SELECT syntax');
    }

    const columnsStr = selectMatch[1].trim();
    const columns = columnsStr === '*' 
      ? ['*'] 
      : columnsStr.split(',').map(col => col.trim());

    // Detect aggregate functions
    const aggregates = [];
    const nonAggregateColumns = [];
    
    columns.forEach(col => {
      const aggMatch = col.match(/(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)(?:\s+AS\s+(\w+))?/i);
      if (aggMatch) {
        aggregates.push({
          function: aggMatch[1].toUpperCase(),
          column: aggMatch[2],
          alias: aggMatch[3] || null
        });
      } else {
        // Non-aggregate column (should be in GROUP BY)
        nonAggregateColumns.push(col);
      }
    });
    
    const hasAggregates = aggregates.length > 0;

    // Extract FROM table and check for JOIN
    let table = null;
    let join = null;
    let aliases = {}; // Store table aliases
    
    // Check for JOIN syntax (supports LEFT JOIN, INNER JOIN, JOIN)
    const joinMatch = normalizedQuery.match(/FROM\s+(\w+)(?:\s+(\w+))?\s+(LEFT\s+JOIN|INNER\s+JOIN|JOIN)\s+(\w+)(?:\s+(\w+))?\s+ON\s+(\w+)\.(\w+)\s*=\s*(\w+)\.(\w+)/i);
    
    if (joinMatch) {
      // JOIN query
      const leftTableName = joinMatch[1].trim();
      const leftAlias = joinMatch[2] ? joinMatch[2].trim() : null;
      const joinType = joinMatch[3].trim().toUpperCase().replace(/\s+/g, '_');
      const rightTableName = joinMatch[4].trim();
      const rightAlias = joinMatch[5] ? joinMatch[5].trim() : null;
      const onLeftTable = joinMatch[6].trim();
      const onLeftColumn = joinMatch[7].trim();
      const onRightTable = joinMatch[8].trim();
      const onRightColumn = joinMatch[9].trim();
      
      // Store aliases
      if (leftAlias) {
        aliases[leftAlias] = leftTableName;
      }
      if (rightAlias) {
        aliases[rightAlias] = rightTableName;
      }
      
      // Resolve actual table names from aliases
      const leftTable = aliases[onLeftTable] || onLeftTable;
      const rightTable = aliases[onRightTable] || onRightTable;
      
      table = leftTableName; // Primary table
      
      join = {
        type: joinType,
        table: rightTableName,
        leftTable,
        leftColumn: onLeftColumn,
        rightTable,
        rightColumn: onRightColumn,
        leftAlias,
        rightAlias
      };
    } else {
      // Simple FROM query (may have alias)
      const fromMatch = normalizedQuery.match(/FROM\s+(\w+)(?:\s+(\w+))?/i);
      if (!fromMatch) {
        throw new Error('Invalid FROM syntax');
      }
      table = fromMatch[1].trim();
      if (fromMatch[2]) {
        aliases[fromMatch[2].trim()] = table;
      }
    }
    
    // Process columns to resolve aliases
    const processedColumns = columns.map(col => {
      // Check if column has table prefix (e.g., e.name or employee.name)
      const prefixMatch = col.match(/^(\w+)\.(\w+)$/);
      if (prefixMatch) {
        const tableRef = prefixMatch[1];
        const columnName = prefixMatch[2];
        // Resolve alias to actual table name
        const actualTable = aliases[tableRef] || tableRef;
        return `${actualTable}.${columnName}`;
      }
      return col;
    });

    // Extract WHERE clause (optional)
    let where = undefined;
    const whereMatch = normalizedQuery.match(/WHERE\s+(.*?)(?:GROUP BY|ORDER BY|LIMIT|;|$)/i);
    
    if (whereMatch) {
      const whereStr = whereMatch[1].trim();
      
      // Parse WHERE condition (column operator value)
      const conditionMatch = whereStr.match(/(\w+)\s*(>=|<=|=|>|<|!=)\s*(.+)/);
      
      if (conditionMatch) {
        const column = conditionMatch[1].trim();
        const operator = conditionMatch[2];
        let value = conditionMatch[3].trim();
        
        // Remove quotes if present
        value = value.replace(/^['"]|['"]$/g, '');
        
        // Convert to number if applicable
        if (!isNaN(Number(value))) {
          value = Number(value);
        }
        
        where = { column, operator, value };
      }
    }

    // Extract GROUP BY clause (optional)
    let groupBy = undefined;
    const groupByMatch = normalizedQuery.match(/GROUP BY\s+([\w.,\s]+?)(?:ORDER BY|LIMIT|;|$)/i);
    if (groupByMatch) {
      groupBy = groupByMatch[1].trim().split(',').map(col => col.trim());
    }

    // Extract ORDER BY clause (optional)
    let orderBy = undefined;
    const orderByMatch = normalizedQuery.match(/ORDER BY\s+(\w+)(?:\s+(ASC|DESC))?/i);
    if (orderByMatch) {
      orderBy = {
        column: orderByMatch[1].trim(),
        direction: orderByMatch[2] ? orderByMatch[2].toUpperCase() : 'ASC'
      };
    }

    // Extract LIMIT clause (optional)
    let limit = undefined;
    const limitMatch = normalizedQuery.match(/LIMIT\s+(\d+)/i);
    if (limitMatch) {
      limit = parseInt(limitMatch[1], 10);
    }

    return {
      type: 'SELECT',
      columns: processedColumns,
      nonAggregateColumns,
      table,
      join,
      where,
      groupBy,
      aggregates,
      hasAggregates,
      distinct,
      orderBy,
      limit,
      aliases,
    };
  } catch (error) {
    console.error('SQL parsing error:', error);
    return null;
  }
}

export function validateQuery(parsed) {
  if (!parsed) {
    return 'Could not parse query. Please check syntax.';
  }
  
  if (parsed.columns.length === 0) {
    return 'No columns specified in SELECT clause.';
  }
  
  if (!parsed.table) {
    return 'No table specified in FROM clause.';
  }
  
  return null; // Valid
}
