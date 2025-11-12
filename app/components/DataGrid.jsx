'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function DataGrid({
  data,
  highlightColumns = [],
  highlightRows = [],
  evaluatingRow,
  fadeRows = [],
  className = '',
}) {
  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No data to display
      </div>
    );
  }

  const headers = Object.keys(data[0]);

  return (
    <div className={`overflow-x-auto border-2 border-purple-600 rounded-lg ${className}`}>
      <table className="w-full border-collapse bg-white shadow-lg min-w-[500px]">
        <thead>
          <tr className="bg-purple-800 border-b-2 border-purple-900">
            <th className="border-r border-purple-600 px-2 sm:px-3 py-2 text-center font-bold text-xs text-purple-200 bg-purple-900 w-8 sm:w-12">
              #
            </th>
            {headers.map((header, index) => (
              <motion.th
                key={header}
                className={`border-r border-purple-600 px-3 sm:px-4 py-2 sm:py-3 text-left font-bold text-xs sm:text-sm uppercase tracking-wide ${
                  highlightColumns.includes(header)
                    ? 'bg-purple-400 border-purple-600 border-2 text-white'
                    : 'bg-purple-800 text-black'
                } ${index === headers.length - 1 ? 'border-r-0' : ''}`}
                animate={
                  highlightColumns.includes(header)
                    ? {
                        backgroundColor: ['#c084fc', '#a855f7', '#c084fc'],
                        transition: { duration: 0.6, repeat: 0 },
                      }
                    : {}
                }
              >
                {header}
              </motion.th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const isHighlighted = highlightRows.includes(rowIndex);
            const isEvaluating = evaluatingRow === rowIndex;
            const shouldFade = fadeRows.includes(rowIndex);

            return (
              <motion.tr
                key={rowIndex}
                className={`border-b border-purple-300 ${
                  rowIndex % 2 === 0 ? 'bg-white' : 'bg-purple-50'
                } ${isEvaluating ? 'bg-yellow-100' : ''} ${
                  isHighlighted ? 'bg-purple-200' : ''
                } hover:bg-purple-100 transition-colors`}
                animate={{
                  opacity: shouldFade ? 0.3 : 1,
                  transition: { duration: 0.4 },
                }}
              >
                <td className="border-r border-purple-300 px-3 py-2 text-center text-xs font-semibold text-black bg-purple-100">
                  {rowIndex + 1}
                </td>
                {headers.map((header, colIndex) => {
                  const cellValue = row[header];
                  const isHighlightedCell =
                    highlightColumns.includes(header) &&
                    (isHighlighted || isEvaluating);

                  return (
                    <motion.td
                      key={`${rowIndex}-${header}`}
                      className={`border-r border-purple-300 px-4 py-3 text-sm text-black ${
                        isHighlightedCell
                          ? 'bg-purple-400 border-purple-600 border-2 font-semibold text-white'
                          : ''
                      } ${colIndex === headers.length - 1 ? 'border-r-0' : ''}`}
                      animate={
                        isHighlightedCell && isEvaluating
                          ? {
                              scale: [1, 1.05, 1],
                              backgroundColor: ['#c084fc', '#a855f7', '#c084fc'],
                              transition: { duration: 0.6 },
                            }
                          : {}
                      }
                    >
                      {String(cellValue)}
                    </motion.td>
                  );
                })}
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
