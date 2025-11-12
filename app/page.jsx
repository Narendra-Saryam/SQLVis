'use client';

import React, { useState, useEffect } from 'react';
import QueryInput from './components/QueryInput';
import DataGrid from './components/DataGrid';
import AnimationController from './components/AnimationController';
import StepCaption from './components/StepCaption';
import QueryLog from './components/QueryLog';
import ResultTable from './components/ResultTable';
import UploadCSV from './components/UploadCSV';
import { parseSQL, validateQuery } from '@/src/utils/sqlParser';
import { parseCSV, loadSampleData, exportToCSV } from '@/src/utils/csvUtils';
import { generateExecutionSteps } from '@/src/utils/animationSteps';
import { executeQuery } from '@/src/utils/queryExecutor';

export default function Home() {
  // Multi-table support for JOINs
  const [tables, setTables] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState({
    table1: false,
    table2: false
  });
  const [resultData, setResultData] = useState([]);
  const [executionSteps, setExecutionSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState('');
  const [primaryTable, setPrimaryTable] = useState('');

  // Load sample data only if no user tables uploaded
  useEffect(() => {
    const hasUserTables = Object.keys(tables).length > 0;
    if (!hasUserTables) {
      loadSampleData().then((data) => {
        setTables({
          employeeTable: data
        });
        setPrimaryTable('employeeTable');
      });
    }
  }, []);

  // Auto-play animation
  useEffect(() => {
    if (!isPlaying || currentStep >= executionSteps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const currentStepData = executionSteps[currentStep];
    const timeout = setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, currentStepData.duration / speed);

    return () => clearTimeout(timeout);
  }, [isPlaying, currentStep, executionSteps, speed]);

  const handleRunQuery = (queryText) => {
    setError('');
    setResultData([]);
    setExecutionSteps([]);
    setCurrentStep(0);
    setIsPlaying(false);

    // Parse SQL
    const parsed = parseSQL(queryText);
    const validationError = validateQuery(parsed);

    if (validationError) {
      setError(validationError);
      return;
    }

    if (!parsed) {
      setError('Failed to parse query');
      return;
    }

    // Check if table exists
    let sourceData;
    if (parsed.join) {
      // For JOIN queries, check both tables exist
      const leftTable = parsed.join.leftTable;
      const rightTable = parsed.join.rightTable;
      
      if (!tables[leftTable] || tables[leftTable].length === 0) {
        setError(`Table "${leftTable}" not found or is empty. Available tables: ${Object.keys(tables).filter(k => tables[k].length > 0).join(', ')}`);
        return;
      }
      
      if (!tables[rightTable] || tables[rightTable].length === 0) {
        setError(`Table "${rightTable}" not found or is empty. Available tables: ${Object.keys(tables).filter(k => tables[k].length > 0).join(', ')}`);
        return;
      }
      
      // Use the left table as primary for display
      sourceData = tables[leftTable];
      setPrimaryTable(leftTable);
    } else {
      // For simple queries, check single table
      sourceData = tables[parsed.table];
      if (!sourceData || sourceData.length === 0) {
        setError(`Table "${parsed.table}" not found or is empty. Available tables: ${Object.keys(tables).filter(k => tables[k].length > 0).join(', ')}`);
        return;
      }
      setPrimaryTable(parsed.table);
    }

    // Execute query to get results
    const results = executeQuery(parsed, sourceData, tables);
    setResultData(results);

    // Generate execution steps
    const steps = generateExecutionSteps(parsed, sourceData, tables);
    setExecutionSteps(steps);

    // Auto-start animation
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const handleUploadCSV = async (csvText, filename, tableSlot) => {
    try {
      const data = await parseCSV(csvText);
      const tableName = filename.replace('.csv', '');
      
      // Clear default sample data when user uploads first file
      setTables(prev => {
        const newTables = { ...prev };
        // Remove default employeeTable if it exists
        if ('employeeTable' in newTables && Object.keys(newTables).length === 1) {
          delete newTables.employeeTable;
        }
        return {
          ...newTables,
          [tableName]: data
        };
      });
      
      // Mark this slot as uploaded
      setUploadedFiles(prev => ({
        ...prev,
        [tableSlot]: true
      }));
      
      // If this is the primary table slot, set it as primary
      if (tableSlot === 'table1') {
        setPrimaryTable(tableName);
      }
      
      setResultData([]);
      setExecutionSteps([]);
      setCurrentStep(0);
      setError('');
    } catch {
      setError('Failed to parse CSV file. Please check the format.');
    }
  };

  const handleExportResults = () => {
    exportToCSV(resultData, 'query_results.csv');
  };

  const handlePlay = () => {
    if (currentStep < executionSteps.length - 1) {
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (currentStep < executionSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setIsPlaying(false);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setIsPlaying(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed);
  };

  // Get current step data for visualization
  const currentStepData = executionSteps[currentStep];

  // Generate log entries
  const logEntries = executionSteps.map((step) => step.description);

  // Determine which rows should fade out
  const fadeRows = currentStepData?.type === 'row-evaluate' && !currentStepData.predicateResult
    ? [currentStepData.evaluatingRow]
    : [];

  // Get current source data for display
  const sourceData = tables[primaryTable] || [];
  
  // Get list of loaded tables
  const loadedTables = Object.keys(tables).filter(k => tables[k].length > 0);

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <label className="text-xs font-semibold text-purple-300">Primary Table:</label>
            <UploadCSV 
              onUpload={(csv, filename) => handleUploadCSV(csv, filename, 'table1')} 
              label="Upload Table 1"
              icon="📊"
              isUploaded={uploadedFiles.table1}
            />
          </div>
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <label className="text-xs font-semibold text-purple-300">Secondary Table (for JOINs):</label>
            <UploadCSV 
              onUpload={(csv, filename) => handleUploadCSV(csv, filename, 'table2')} 
              label="Upload Table 2"
              icon="📋"
              isUploaded={uploadedFiles.table2}
            />
          </div>
        </div>
        <div className="text-xs sm:text-sm text-purple-200 bg-purple-900 p-2 sm:p-3 rounded-lg border border-purple-700 w-full sm:w-auto">
          <div className="font-semibold text-purple-100 mb-1">Loaded Tables:</div>
          {loadedTables.length > 0 ? (
            <ul className="list-disc list-inside text-xs sm:text-sm">
              {loadedTables.map(name => (
                <li key={name} className="truncate">
                  <strong className="text-purple-300">{name}</strong> <span className="text-purple-400">({tables[name].length} rows)</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-purple-400 italic text-xs sm:text-sm">No tables loaded</p>
          )}
        </div>
      </div>

      {/* Query Input */}
      <QueryInput onRunQuery={handleRunQuery} disabled={isPlaying} />

      {/* Error Display */}
      {error && (
        <div
          className="bg-red-900 border-l-4 border-red-500 p-4 rounded-r-lg shadow-lg"
          role="alert"
        >
          <p className="text-red-200 font-semibold">Error:</p>
          <p className="text-red-100">{error}</p>
        </div>
      )}

      {/* Step Caption */}
      {currentStepData && (
        <StepCaption
          description={currentStepData.description}
          stepNumber={currentStep}
          totalSteps={executionSteps.length}
        />
      )}

      {/* Main Content Grid */}
      {executionSteps.length > 0 && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Data Grid(s) */}
            <div className="lg:col-span-2 space-y-3 md:space-y-4">
              {/* Show all loaded tables */}
              {loadedTables.map((tableName) => {
                // Determine if this is the left or right table in a JOIN
                const isLeftTable = currentStepData?.joinTables && currentStepData.joinTables[0] === tableName;
                const isRightTable = currentStepData?.joinTables && currentStepData.joinTables[1] === tableName;
                const isJoinStep = currentStepData?.joinTables;
                
                return (
                  <div key={tableName} className="bg-gradient-to-br from-purple-900 to-purple-950 rounded-lg shadow-2xl p-3 md:p-4 border-2 border-purple-700">
                    <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-purple-100">
                      Source Table: {tableName}
                    </h2>
                    <DataGrid
                      data={tables[tableName]}
                      highlightColumns={
                        isLeftTable && currentStepData?.leftHighlightColumns
                          ? currentStepData.leftHighlightColumns
                          : isRightTable && currentStepData?.rightHighlightColumns
                          ? currentStepData.rightHighlightColumns
                          : tableName === primaryTable ? (currentStepData?.highlightColumns || []) : []
                      }
                      highlightRows={
                        isLeftTable && currentStepData?.leftHighlightRows
                          ? currentStepData.leftHighlightRows
                          : isRightTable && currentStepData?.rightHighlightRows
                          ? currentStepData.rightHighlightRows
                          : tableName === primaryTable ? (currentStepData?.highlightRows || []) : []
                      }
                      evaluatingRow={tableName === primaryTable ? currentStepData?.evaluatingRow : undefined}
                      fadeRows={tableName === primaryTable ? fadeRows : []}
                    />
                  </div>
                );
              })}
            </div>

            {/* Query Log */}
            <div className="lg:col-span-1">
              <QueryLog steps={logEntries} currentStep={currentStep} />
            </div>
          </div>

          {/* Animation Controls */}
          <AnimationController
            isPlaying={isPlaying}
            currentStep={currentStep}
            totalSteps={executionSteps.length}
            speed={speed}
            onPlay={handlePlay}
            onPause={handlePause}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onReset={handleReset}
            onSpeedChange={handleSpeedChange}
          />

          {/* Result Table */}
          {resultData.length > 0 && currentStep === executionSteps.length - 1 && (
            <ResultTable data={resultData} onExport={handleExportResults} />
          )}
        </>
      )}

      {/* Initial State - No Query Run Yet */}
      {executionSteps.length === 0 && !error && loadedTables.length > 0 && (
        <div className="space-y-4">
          {loadedTables.map((tableName) => (
            <div key={tableName} className="bg-gradient-to-br from-purple-900 to-purple-950 rounded-lg shadow-2xl p-8 border-2 border-purple-700">
              <h2 className="text-xl font-semibold mb-4 text-purple-100">
                Preview: {tableName}
              </h2>
              <DataGrid data={tables[tableName]} className="mb-6" />
            </div>
          ))}
          <div className="text-center text-purple-200 bg-gradient-to-br from-purple-900 to-purple-950 rounded-lg shadow-2xl p-8 border-2 border-purple-700">
            <p className="text-lg">👆 Enter a SQL query above and click &quot;Run Query&quot; to begin!</p>
            <p className="text-sm mt-2">
              Example: <code className="bg-purple-800 px-2 py-1 rounded text-purple-100">SELECT name, dep FROM {primaryTable} WHERE salary &gt;= 30000</code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
