'use client';

import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

export default function UploadCSV({ onUpload, label = 'Upload CSV', icon = null, isUploaded = false }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (text) {
        onUpload(text, file.name);
      }
    };
    reader.readAsText(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
        aria-label={label}
      />
      <button
        onClick={handleClick}
        className={`flex items-center gap-2 text-white px-4 py-2 rounded-md transition-colors text-sm shadow-lg ${
          isUploaded 
            ? 'bg-green-600 hover:bg-green-500' 
            : 'bg-purple-600 hover:bg-purple-500'
        }`}
        aria-label={label}
      >
        {icon ? <span>{icon}</span> : <Upload size={18} />}
        {isUploaded ? '✓ ' : ''}{label}
      </button>
    </div>
  );
}
