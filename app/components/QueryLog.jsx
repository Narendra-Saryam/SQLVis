'use client';

import React from 'react';

export default function QueryLog({ steps, currentStep }) {
  return (
    <div className="bg-gradient-to-br from-purple-950 to-purple-900 text-purple-100 rounded-lg shadow-2xl p-4 font-mono text-sm h-full border-2 border-purple-700">
      <h3 className="text-lg font-semibold mb-4 text-purple-300">Execution Log</h3>
      <div className="space-y-2">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`p-2 rounded transition-all ${
              index === currentStep
                ? 'bg-purple-600 text-white font-bold shadow-lg'
                : index < currentStep
                ? 'text-purple-400'
                : 'text-purple-500'
            }`}
          >
            <span className="mr-2">{index === currentStep ? '▶' : '•'}</span>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
