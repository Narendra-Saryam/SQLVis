'use client';

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, BookOpen } from 'lucide-react';

const defaultQuery = `SELECT name, dep 
FROM employeeTable 
WHERE salary >= 30000`;

const exampleQueries = [
  {
    label: 'Basic SELECT',
    query: 'SELECT name, dep FROM employeeTable WHERE salary >= 30000'
  },
  {
    label: 'COUNT Aggregate',
    query: 'SELECT COUNT(*) AS total_employees FROM employeeTable'
  },
  {
    label: 'SUM & AVG',
    query: 'SELECT SUM(salary) AS total_salary, AVG(salary) AS avg_salary FROM employeeTable'
  },
  {
    label: 'GROUP BY with COUNT',
    query: 'SELECT dep, COUNT(*) AS employee_count FROM employeeTable GROUP BY dep'
  },
  {
    label: 'MIN & MAX',
    query: 'SELECT MIN(salary) AS min_salary, MAX(salary) AS max_salary FROM employeeTable'
  },
  {
    label: 'INNER JOIN',
    query: 'SELECT * FROM employee_with_dept_id JOIN department ON employee_with_dept_id.dept_id = department.dept_id'
  },
  {
    label: 'LEFT JOIN with Aliases',
    query: 'SELECT e.emp_id, e.name, e.salary, d.dept_name, d.location FROM employee e LEFT JOIN department d ON e.dept_id = d.dept_id'
  },
  {
    label: 'ORDER BY (Sort)',
    query: 'SELECT name, salary FROM employeeTable ORDER BY salary DESC'
  },
  {
    label: 'DISTINCT (Unique)',
    query: 'SELECT DISTINCT dep FROM employeeTable'
  },
  {
    label: 'LIMIT (Top N)',
    query: 'SELECT name, salary FROM employeeTable ORDER BY salary DESC LIMIT 3'
  }
];

export default function QueryInput({ onRunQuery, disabled = false }) {
  const [query, setQuery] = useState(defaultQuery);
  const [showExamples, setShowExamples] = useState(false);

  const handleRun = () => {
    if (query.trim()) {
      onRunQuery(query);
    }
  };

  const loadExample = (exampleQuery) => {
    setQuery(exampleQuery);
    setShowExamples(false);
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-900 to-purple-950 rounded-lg shadow-2xl overflow-hidden border-2 border-purple-700">
      <div className="bg-gradient-to-r from-purple-800 to-purple-700 text-white px-4 py-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold">SQL Query Editor</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowExamples(!showExamples)}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-3 py-2 rounded-md transition-colors text-sm"
            aria-label="Show example queries"
          >
            <BookOpen size={16} />
            Examples
          </button>
          <button
            onClick={handleRun}
            disabled={disabled}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md transition-colors"
            aria-label="Run SQL query"
          >
            <Play size={18} />
            Run Query
          </button>
        </div>
      </div>
      
      {showExamples && (
        <div className="bg-purple-800 border-b border-purple-600 p-3">
          <div className="text-sm font-semibold text-purple-100 mb-2">📚 Example Queries:</div>
          <div className="flex flex-wrap gap-2">
            {exampleQueries.map((example, index) => (
              <button
                key={index}
                onClick={() => loadExample(example.query)}
                className="bg-purple-700 hover:bg-purple-600 text-purple-100 px-3 py-1 rounded border border-purple-500 text-xs font-medium transition-colors"
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="h-40">
        <Editor
          height="100%"
          defaultLanguage="sql"
          value={query}
          onChange={(value) => setQuery(value || '')}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            readOnly: disabled,
            scrollBeyondLastLine: false,
          }}
        />
      </div>
    </div>
  );
}
