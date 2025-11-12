'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function ResultTable({ data, onExport }) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-500">
        <p>No results to display. Run a query to see results.</p>
      </div>
    );
  }

  const headers = Object.keys(data[0]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden"
    >
      <div className="bg-purple-700 text-white px-3 sm:px-4 py-2 sm:py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
        <h2 className="text-base sm:text-lg font-semibold">
          Query Result ({data.length} row{data.length !== 1 ? 's' : ''})
        </h2>
        <button
          onClick={onExport}
          className="flex items-center gap-2 bg-white text-purple-700 hover:bg-purple-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md transition-colors font-semibold text-xs sm:text-sm w-full sm:w-auto justify-center"
          aria-label="Export results to CSV"
        >
          <Download size={16} className="sm:w-[18px] sm:h-[18px]" />
          Export CSV
        </button>
      </div>
      
      <div className="overflow-x-auto max-h-80 sm:max-h-96 border-2 border-purple-600 rounded-b-lg">
        <table className="w-full border-collapse min-w-[500px]">
          <thead className="bg-purple-800 sticky top-0 border-b-2 border-purple-900">
            <tr>
              <th className="border-r border-purple-600 px-2 sm:px-3 py-2 text-center font-bold text-xs text-purple-200 bg-purple-900 w-8 sm:w-12">
                #
              </th>
              {headers.map((header, index) => (
                <th
                  key={header}
                  className={`border-r border-purple-600 px-3 sm:px-4 py-2 sm:py-3 text-left font-bold text-xs sm:text-sm uppercase tracking-wide bg-purple-800 text-black ${
                    index === headers.length - 1 ? 'border-r-0' : ''
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <motion.tr
                key={rowIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: rowIndex * 0.1, duration: 0.3 }}
                className={`border-b border-purple-300 ${
                  rowIndex % 2 === 0 ? 'bg-white' : 'bg-purple-50'
                } hover:bg-purple-100 transition-colors`}
              >
                <td className="border-r border-purple-300 px-2 sm:px-3 py-2 text-center text-xs font-semibold text-black bg-purple-100">
                  {rowIndex + 1}
                </td>
                {headers.map((header, colIndex) => (
                  <td
                    key={`${rowIndex}-${header}`}
                    className={`border-r border-purple-300 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-black ${
                      colIndex === headers.length - 1 ? 'border-r-0' : ''
                    }`}
                  >
                    {String(row[header])}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
