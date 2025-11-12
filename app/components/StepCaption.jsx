'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function StepCaption({
  description,
  stepNumber,
  totalSteps,
}) {
  return (
    <motion.div
      key={stepNumber}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
      className="bg-gradient-to-r from-purple-900 to-purple-800 border-l-4 border-purple-400 p-4 rounded-r-lg shadow-2xl"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="flex items-start gap-3">
        <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-lg">
          {stepNumber + 1}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-purple-100 mb-1">
            Step {stepNumber + 1} of {totalSteps}
          </h3>
          <p className="text-purple-200">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
