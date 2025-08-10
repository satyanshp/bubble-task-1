'use client';

import { useState } from 'react';

const AxisSelector = ({ title, selected, onSelect, statements }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`w-full flex items-center justify-between text-xl font-bold text-slate-800 ${isCollapsed ? 'mb-0' : 'mb-4'} hover:text-slate-600 transition-colors`}
      >
        <div className="flex items-center">
          <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></span>
          {title}
        </div>
        <div className="flex items-center">
          <span className="text-sm font-medium text-slate-600 mr-2">
            {statements[selected]}
          </span>
          <svg
            className={`w-5 h-5 text-slate-600 transition-transform duration-200 ${
              isCollapsed ? 'rotate-0' : 'rotate-180'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
        isCollapsed ? 'max-h-0 opacity-0' : 'max-h-96 opacity-100'
      }`}>
        <div className="space-y-3 pt-2">
          {statements.map((statement, index) => (
            <label
              key={index}
              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                selected === index
                  ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg'
                  : 'border-slate-200 hover:border-slate-300 bg-white/50'
              }`}
            >
              <input
                type="radio"
                name={title.toLowerCase().replace(/\s+/g, '-')}
                value={index}
                checked={selected === index}
                onChange={() => onSelect(index)}
                className="sr-only"
              />
              <div className={`w-5 h-5 flex items-center justify-center rounded-full border-2 mr-4 flex-shrink-0 transition-all duration-200 ${
                selected === index
                  ? 'border-blue-500 bg-blue-500 shadow-md'
                  : 'border-slate-300 bg-white'
              }`}>
                {selected === index && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                )}
              </div>
              <span className={`text-sm font-medium transition-colors duration-200 ${
                selected === index ? 'text-blue-900' : 'text-slate-700'
              }`}>
                {statement}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AxisSelector;

