'use client';

import React from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react';

const speedOptions = [0.5, 1, 2];

export default function AnimationController({
  isPlaying,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onReset,
  onSpeedChange,
}) {
  return (
    <div className="bg-gradient-to-br from-purple-900 to-purple-950 rounded-lg shadow-2xl p-3 sm:p-4 border-2 border-purple-700">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
        {/* Playback controls */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={onReset}
            className="p-2 bg-purple-700 hover:bg-purple-600 text-purple-100 rounded-md transition-colors"
            aria-label="Reset animation"
            title="Reset"
          >
            <RotateCcw size={18} className="sm:w-5 sm:h-5" />
          </button>
          
          <button
            onClick={onPrevious}
            disabled={currentStep === 0}
            className="p-2 bg-purple-700 hover:bg-purple-600 disabled:bg-purple-900 disabled:cursor-not-allowed text-purple-100 rounded-md transition-colors"
            aria-label="Previous step"
            title="Previous"
          >
            <SkipBack size={18} className="sm:w-5 sm:h-5" />
          </button>
          
          {isPlaying ? (
            <button
              onClick={onPause}
              className="p-2 bg-purple-500 hover:bg-purple-400 text-white rounded-md transition-colors shadow-lg"
              aria-label="Pause animation"
              title="Pause"
            >
              <Pause size={18} className="sm:w-5 sm:h-5" />
            </button>
          ) : (
            <button
              onClick={onPlay}
              disabled={currentStep >= totalSteps - 1}
              className="p-2 bg-green-600 hover:bg-green-500 disabled:bg-purple-900 disabled:cursor-not-allowed text-white rounded-md transition-colors shadow-lg"
              aria-label="Play animation"
              title="Play"
            >
              <Play size={18} className="sm:w-5 sm:h-5" />
            </button>
          )}
          
          <button
            onClick={onNext}
            disabled={currentStep >= totalSteps - 1}
            className="p-2 bg-purple-700 hover:bg-purple-600 disabled:bg-purple-900 disabled:cursor-not-allowed text-purple-100 rounded-md transition-colors"
            aria-label="Next step"
            title="Next"
          >
            <SkipForward size={18} className="sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="flex-1 text-center order-first sm:order-none">
          <span className="text-xs sm:text-sm font-medium text-purple-200">
            Step {currentStep + 1} / {totalSteps}
          </span>
          <div className="w-full bg-purple-950 rounded-full h-1.5 sm:h-2 mt-1 sm:mt-2 border border-purple-700">
            <div
              className="bg-gradient-to-r from-purple-500 to-purple-400 h-1.5 sm:h-2 rounded-full transition-all duration-300 shadow-lg"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              role="progressbar"
              aria-valuenow={currentStep + 1}
              aria-valuemin={1}
              aria-valuemax={totalSteps}
            />
          </div>
        </div>

        {/* Speed control */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-xs sm:text-sm text-purple-300">Speed:</span>
          {speedOptions.map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm transition-colors ${
                speed === s
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-purple-700 hover:bg-purple-600 text-purple-200'
              }`}
              aria-label={`Set speed to ${s}x`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
