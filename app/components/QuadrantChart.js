'use client';

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white/95 backdrop-blur-sm p-4 border border-slate-200 rounded-xl shadow-xl">
        <p className="font-bold text-slate-800 mb-2">{data.name}</p>
        <div className="space-y-1">
          <p className="text-sm text-slate-600">Population: <span className="font-semibold text-slate-800">{data.population}</span></p>
          <p className="text-sm text-slate-600">X: <span className="font-semibold text-slate-800">{typeof data.x === 'number' ? data.x.toFixed(3) : 'N/A'}</span></p>
          <p className="text-sm text-slate-600">Y: <span className="font-semibold text-slate-800">{typeof data.y === 'number' ? data.y.toFixed(3) : 'N/A'}</span></p>
        </div>
      </div>
    );
  }
  return null;
};

const CustomBubbleShape = (props) => {
  const { cx, cy, payload, fill, stroke, strokeWidth } = props;
  const size = payload.calculatedSize || 36;
  const radius = size / 2;
  
  return (
    <circle
      cx={cx}
      cy={cy}
      r={radius}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
};

const QuadrantChart = ({ data, xAxisLabel, yAxisLabel }) => {
  const validData = data.filter(d => typeof d.x === 'number' && typeof d.y === 'number');
  
  if (validData.length === 0) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <p className="text-slate-500 font-medium">No valid data to display</p>
        </div>
      </div>
    );
  }

  const xValues = validData.map(d => d.x);
  const yValues = validData.map(d => d.y);
  const sizeValues = validData.map(d => d.size || d.population);
  
  const sizeMin = Math.min(...sizeValues);
  const sizeMax = Math.max(...sizeValues);

  const getBubbleSize = (value) => {
    if (sizeMax === sizeMin) return 36;
    const normalizedSize = ((value - sizeMin) / (sizeMax - sizeMin)) * 100 + 36;
    return Math.max(36, Math.min(136, normalizedSize));
  };

  const dataWithSizes = validData.map(d => ({
    ...d,
    calculatedSize: getBubbleSize(d.size || d.population)
  }));

  const axisDomain = [-15, 15];

  return (
    <div className="w-full h-[600px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          margin={{
            top: 40,
            right: 40,
            bottom: 80,
            left: 80,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          
          <ReferenceLine x={0} stroke="#64748b" strokeDasharray="3 3" strokeWidth={1} />
          <ReferenceLine y={0} stroke="#64748b" strokeDasharray="3 3" strokeWidth={1} />
          
          <XAxis
            type="number"
            dataKey="x"
            name="X"
            domain={axisDomain}
            ticks={[-15, -10, -5, 0, 5, 10, 15]}
            label={{ 
              value: xAxisLabel, 
              position: 'bottom', 
              offset: 50,
              style: { fontSize: '14px', fontWeight: '600', fill: '#334155' }
            }}
            tick={{ fontSize: 12, fill: '#64748b', fontWeight: '500' }}
            axisLine={{ stroke: '#cbd5e1' }}
            tickLine={{ stroke: '#cbd5e1' }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Y"
            domain={axisDomain}
            ticks={[-15, -10, -5, 0, 5, 10, 15]}
            label={{ 
              value: yAxisLabel, 
              angle: -90, 
              position: 'left', 
              offset: 50,
              style: { fontSize: '14px', fontWeight: '600', fill: '#334155' }
            }}
            tick={{ fontSize: 12, fill: '#64748b', fontWeight: '500' }}
            axisLine={{ stroke: '#cbd5e1' }}
            tickLine={{ stroke: '#cbd5e1' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Scatter
            data={dataWithSizes}
            fill="#f97316"
            stroke="#ea580c"
            strokeWidth={2}
            shape={<CustomBubbleShape />}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default QuadrantChart;
