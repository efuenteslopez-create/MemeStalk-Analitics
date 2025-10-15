
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, ReferenceLine } from 'recharts';
import type { SentimentTimelinePoint } from '../types';

interface TimelineChartProps {
  data: SentimentTimelinePoint[];
  isLoading: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-light-card dark:bg-dark-card p-2 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg">
        <p className="font-bold">{`Hora: ${label}`}</p>
        <p style={{ color: payload[0].stroke }}>{`Puntuación: ${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const SentimentTimelineChart: React.FC<TimelineChartProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse"></div>
    );
  }

  if (!data || data.length === 0) {
    return <div className="flex justify-center items-center h-64 text-gray-500">No hay datos de la línea de tiempo disponibles</div>;
  }

  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="time" tick={{ fill: 'currentColor', fontSize: 12 }} />
          <YAxis domain={[-1, 1]} tick={{ fill: 'currentColor', fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#a0aec0" strokeDasharray="3 3" />
          <Area type="monotone" dataKey="score" stroke="#10B981" fillOpacity={1} fill="url(#colorScore)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentTimelineChart;
