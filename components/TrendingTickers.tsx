
import React from 'react';
import type { TrendingTicker } from '../types';

interface TrendingTickersProps {
  tickers: TrendingTicker[];
  onSelect: (ticker: string) => void;
  isLoading: boolean;
}

const TickerSkeleton: React.FC = () => (
    <li className="flex justify-between items-center py-3 animate-pulse">
        <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        <div className="text-right">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-20 mb-1"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-12 ml-auto"></div>
        </div>
    </li>
);


const TrendingTickers: React.FC<TrendingTickersProps> = ({ tickers, onSelect, isLoading }) => {
  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-emerald-500';
    if (change < 0) return 'text-red-500';
    return 'text-gray-500 dark:text-gray-400';
  };

  return (
    <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">🔥 Acciones en Tendencia</h3>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
        {isLoading && Array.from({ length: 10 }).map((_, i) => <TickerSkeleton key={i} />)}
        
        {!isLoading && tickers.length === 0 && (
            <p className="py-4 text-center text-gray-500">No hay datos de tendencias disponibles.</p>
        )}

        {!isLoading && tickers.map((ticker) => (
          <li
            key={ticker.ticker}
            className="flex justify-between items-center py-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 -mx-4 px-4 rounded-md transition-colors"
            onClick={() => onSelect(ticker.ticker)}
          >
            <div>
              <p className="font-bold text-light-accent dark:text-dark-accent">${ticker.ticker}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{ticker.mentions.toLocaleString()} menciones</p>
            </div>
            <div className={`text-sm font-semibold text-right ${getChangeColor(ticker.sentimentChange)}`}>
              {ticker.sentimentChange >= 0 ? '+' : ''}{ticker.sentimentChange.toFixed(2)}%
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrendingTickers;
