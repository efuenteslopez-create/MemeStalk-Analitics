
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { SentimentDistribution } from '../types';

interface DonutChartProps {
  data: SentimentDistribution | null | undefined;
  isLoading: boolean;
}

const COLORS = {
  positive: '#10B981', // emerald-500
  negative: '#EF4444', // red-500
  neutral: '#F59E0B',  // amber-500
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-light-card dark:bg-dark-card p-2 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg">
        <p className="font-bold">{`${payload[0].name}: ${payload[0].value.toFixed(1)}%`}</p>
      </div>
    );
  }
  return null;
};

const SentimentDonutChart: React.FC<DonutChartProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
        <div className="flex justify-center items-center h-64">
             <div className="w-48 h-48 border-8 border-gray-200 dark:border-gray-700 rounded-full animate-pulse"></div>
        </div>
    );
  }

  if (!data) {
    return <div className="flex justify-center items-center h-64 text-gray-500">No hay datos disponibles</div>;
  }
  
  const chartData = [
    { name: 'Positivo', value: data.positive },
    { name: 'Negativo', value: data.negative },
    { name: 'Neutral', value: data.neutral },
  ];

  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
          >
            <Cell key={`cell-positive`} fill={COLORS.positive} />
            <Cell key={`cell-negative`} fill={COLORS.negative} />
            <Cell key={`cell-neutral`} fill={COLORS.neutral} />
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentDonutChart;
