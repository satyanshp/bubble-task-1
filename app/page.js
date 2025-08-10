'use client';

import { useState, useEffect } from 'react';
import QuadrantChart from './components/QuadrantChart';
import { bubbleData, axisStatements, getStatementValues } from './data/bubbleData';

export default function Home() {
  const [xAxisStatement, setXAxisStatement] = useState(0);
  const [yAxisStatement, setYAxisStatement] = useState(1);
  const [xAxisOpen, setXAxisOpen] = useState(false);
  const [yAxisOpen, setYAxisOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const getUpdatedBubbleData = () => {
    const xValues = getStatementValues(xAxisStatement);
    const yValues = getStatementValues(yAxisStatement);
    
    return bubbleData.map((bubble, index) => {
      return {
        ...bubble,
        x: xValues[index] || 0,
        y: yValues[index] || 0,
        size: bubble.population
      };
    });
  };

  return (
    <main className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-slate-900 to-slate-800' 
        : 'bg-gradient-to-br from-slate-50 to-blue-50'
    } p-6 lg:p-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-3 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
              isDark
                ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                : 'bg-white/80 border-white/20 text-slate-700 hover:bg-white/90'
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>

        <div className="text-center mb-12">
          <h1 className={`text-5xl font-bold mb-4 ${
            isDark 
              ? 'bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
          }`}>
            Interactive Quadrant Chart
          </h1>
          <p className={`text-xl font-medium ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Select different statements for X and Y axes to dynamically update the chart
          </p>
        </div>

        <div className="mb-8">
          <div className={`backdrop-blur-sm rounded-2xl shadow-xl border p-8 ${
            isDark 
              ? 'bg-white/10 border-white/20' 
              : 'bg-white/80 border-white/20'
          }`}>
            <QuadrantChart 
              data={getUpdatedBubbleData()}
              xAxisLabel={axisStatements[xAxisStatement]}
              yAxisLabel={axisStatements[yAxisStatement]}
            />
          </div>
        </div>

        <div className="mb-8 relative z-10">
          <div className={`backdrop-blur-sm rounded-2xl shadow-xl border p-6 ${
            isDark 
              ? 'bg-white/10 border-white/20' 
              : 'bg-white/80 border-white/20'
          }`}>
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 relative">
                <label className={`block text-sm font-semibold mb-2 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full inline-block mr-2"></span>
                  X-Axis Statement
                </label>
                <div className="relative">
                  <button
                    onClick={() => {
                      setXAxisOpen(!xAxisOpen);
                      setYAxisOpen(false);
                    }}
                    className={`w-full px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 flex items-center justify-between ${
                      isDark
                        ? 'bg-white/10 border-2 border-white/20 text-white hover:border-white/30 focus:border-blue-400'
                        : 'bg-white/50 border-2 border-slate-200 text-slate-700 hover:border-slate-300 focus:border-blue-500'
                    }`}
                  >
                    <span className="truncate">{axisStatements[xAxisStatement]}</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${
                        xAxisOpen ? 'rotate-180' : 'rotate-0'
                      } ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {xAxisOpen && (
                    <div className={`absolute top-full left-0 right-0 mt-2 backdrop-blur-sm rounded-xl border-2 shadow-xl z-10 max-h-64 overflow-y-auto ${
                      isDark
                        ? 'bg-slate-800/95 border-slate-600'
                        : 'bg-white/95 border-slate-200'
                    }`}>
                      <div className="p-2 space-y-1">
                        {axisStatements.map((statement, index) => (
                          <label
                            key={index}
                            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                              xAxisStatement === index
                                ? isDark
                                  ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700'
                                  : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'
                                : isDark
                                  ? 'hover:bg-slate-700/50'
                                  : 'hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="x-axis-statement"
                              value={index}
                              checked={xAxisStatement === index}
                              onChange={() => {
                                setXAxisStatement(index);
                                setXAxisOpen(false);
                              }}
                              className="sr-only"
                            />
                            <div className={`w-4 h-4 flex items-center justify-center rounded-full border-2 mr-3 flex-shrink-0 transition-all duration-200 ${
                              xAxisStatement === index
                                ? 'border-blue-500 bg-blue-500 shadow-sm'
                                : isDark
                                  ? 'border-slate-500 bg-slate-700'
                                  : 'border-slate-300 bg-white'
                            }`}>
                              {xAxisStatement === index && (
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              )}
                            </div>
                            <span className={`text-sm font-medium transition-colors duration-200 ${
                              xAxisStatement === index 
                                ? isDark ? 'text-blue-300' : 'text-blue-900'
                                : isDark ? 'text-slate-300' : 'text-slate-700'
                            }`}>
                              {statement}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 relative">
                <label className={`block text-sm font-semibold mb-2 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full inline-block mr-2"></span>
                  Y-Axis Statement
                </label>
                <div className="relative">
                  <button
                    onClick={() => {
                      setYAxisOpen(!yAxisOpen);
                      setXAxisOpen(false);
                    }}
                    className={`w-full px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 flex items-center justify-between ${
                      isDark
                        ? 'bg-white/10 border-2 border-white/20 text-white hover:border-white/30 focus:border-blue-400'
                        : 'bg-white/50 border-2 border-slate-200 text-slate-700 hover:border-slate-300 focus:border-blue-500'
                    }`}
                  >
                    <span className="truncate">{axisStatements[yAxisStatement]}</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${
                        yAxisOpen ? 'rotate-180' : 'rotate-0'
                      } ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {yAxisOpen && (
                    <div className={`absolute top-full left-0 right-0 mt-2 backdrop-blur-sm rounded-xl border-2 shadow-xl z-10 max-h-64 overflow-y-auto ${
                      isDark
                        ? 'bg-slate-800/95 border-slate-600'
                        : 'bg-white/95 border-slate-200'
                    }`}>
                      <div className="p-2 space-y-1">
                        {axisStatements.map((statement, index) => (
                          <label
                            key={index}
                            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                              yAxisStatement === index
                                ? isDark
                                  ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700'
                                  : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'
                                : isDark
                                  ? 'hover:bg-slate-700/50'
                                  : 'hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="y-axis-statement"
                              value={index}
                              checked={yAxisStatement === index}
                              onChange={() => {
                                setYAxisStatement(index);
                                setYAxisOpen(false);
                              }}
                              className="sr-only"
                            />
                            <div className={`w-4 h-4 flex items-center justify-center rounded-full border-2 mr-3 flex-shrink-0 transition-all duration-200 ${
                              yAxisStatement === index
                                ? 'border-blue-500 bg-blue-500 shadow-sm'
                                : isDark
                                  ? 'border-slate-500 bg-slate-700'
                                  : 'border-slate-300 bg-white'
                            }`}>
                              {yAxisStatement === index && (
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              )}
                            </div>
                            <span className={`text-sm font-medium transition-colors duration-200 ${
                              yAxisStatement === index 
                                ? isDark ? 'text-blue-300' : 'text-blue-900'
                                : isDark ? 'text-slate-300' : 'text-slate-700'
                            }`}>
                              {statement}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm rounded-2xl shadow-xl border p-8 ${
          isDark 
            ? 'bg-white/10 border-white/20' 
            : 'bg-white/80 border-white/20'
        }`}>
          <h2 className={`text-3xl font-bold mb-6 ${
            isDark ? 'text-slate-200' : 'text-slate-800'
          }`}>Data Table</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className={isDark ? 'bg-slate-800/50' : 'bg-slate-50/50'}>
                <tr>
                  <th className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Bubble
                  </th>
                  <th className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Population
                  </th>
                  <th className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {axisStatements[xAxisStatement]}
                  </th>
                  <th className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {axisStatements[yAxisStatement]}
                  </th>
                </tr>
              </thead>
              <tbody className={isDark ? 'bg-slate-800/30 divide-y divide-slate-600' : 'bg-white/50 divide-y divide-slate-200'}>
                {getUpdatedBubbleData().map((bubble) => (
                  <tr key={bubble.id} className={`transition-colors ${
                    isDark ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50/50'
                  }`}>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${
                      isDark ? 'text-slate-200' : 'text-slate-800'
                    }`}>
                      {bubble.name}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {bubble.population}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {typeof bubble.x === 'number' ? bubble.x.toFixed(6) : 'N/A'}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {typeof bubble.y === 'number' ? bubble.y.toFixed(6) : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
