
import React from 'react';

interface CodeInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const CodeInput: React.FC<CodeInputProps> = ({ value, onChange }) => {
  return (
    <div className="h-full flex flex-col">
       <label htmlFor="code-input" className="block text-sm font-medium text-slate-400 mb-1">
        Code
      </label>
      <textarea
        id="code-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your code here..."
        className="flex-grow w-full bg-slate-950 border border-slate-700 text-slate-300 font-mono text-sm rounded-lg p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
        style={{ minHeight: '400px' }}
        spellCheck="false"
      />
    </div>
  );
};
