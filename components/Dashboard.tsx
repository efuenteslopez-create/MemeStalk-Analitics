
import React from 'react';
import type { SentimentData } from '../types';
import SentimentDonutChart from './SentimentDonutChart';
import SentimentTimelineChart from './SentimentTimelineChart';
import RecentPosts from './RecentPosts';
import TrendingTickers from './TrendingTickers';
import AIAnalysis from './AIAnalysis';

interface DashboardProps {
  data: SentimentData | null;
  isLoading: boolean;
  error: string | null;
  onSelectTicker: (ticker: string) => void;
  aiAnalysis: string | null;
  isAnalysisLoading: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ data, isLoading, error, onSelectTicker, aiAnalysis, isAnalysisLoading }) => {
  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  if (!data && !isLoading) {
    return <div className="text-center py-10 text-gray-500">Busque un ticker para empezar (p. ej., GME, AMC, TSLA).</div>;
  }

  const tickerSymbol = data?.ticker || '...';
  
  return (
    <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-4 sm:px-0">
        
        {data && <h2 className="text-2xl font-bold mb-4 text-light-text dark:text-dark-text">Análisis de Sentimiento para ${tickerSymbol}</h2>}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg p-4">
                <h3 className="text-lg font-semibold mb-2">Distribución del Sentimiento</h3>
                <SentimentDonutChart data={data?.distribution} isLoading={isLoading} />
              </div>
              <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg p-4">
                <h3 className="text-lg font-semibold mb-2">Línea de Tiempo del Sentimiento (24h)</h3>
                <SentimentTimelineChart data={data?.timeline ?? []} isLoading={isLoading} />
              </div>
            </div>
            
            <AIAnalysis analysis={aiAnalysis} isLoading={isAnalysisLoading} />

            <RecentPosts posts={data?.recentPosts ?? []} isLoading={isLoading} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <TrendingTickers tickers={data?.trendingTickers ?? []} onSelect={onSelectTicker} isLoading={isLoading} />
          </div>

        </div>
      </div>
    </main>
  );
};

export default Dashboard;
