
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { getSentimentData, getAIAnalysis } from './services/geminiService';
import type { SentimentData } from './types';

const App: React.FC = () => {
  const [ticker, setTicker] = useState<string>('GME');
  const [sentimentData, setSentimentData] = useState<SentimentData | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (currentTicker: string) => {
    if (!currentTicker) return;

    setIsLoading(true);
    setIsAnalysisLoading(true);
    setError(null);
    setSentimentData(null);
    setAiAnalysis(null);

    try {
      const data = await getSentimentData(currentTicker);
      setSentimentData(data);
      setIsLoading(false); // Stop main loading once data is available for analysis

      // Now fetch AI analysis
      const analysis = await getAIAnalysis(data);
      setAiAnalysis(analysis);

    } catch (err) {
      console.error(err);
      setError(`No se pudieron obtener los datos de ${currentTicker}. Inténtalo de nuevo.`);
      setSentimentData(null);
    } finally {
      setIsLoading(false);
      setIsAnalysisLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(ticker);
  }, [fetchData, ticker]);
  
  const handleSearch = (newTicker: string) => {
    setTicker(newTicker.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text">
      <Header onSearch={handleSearch} currentTicker={ticker} />
      <Dashboard 
        data={sentimentData} 
        isLoading={isLoading} 
        error={error} 
        onSelectTicker={handleSearch}
        aiAnalysis={aiAnalysis}
        isAnalysisLoading={isAnalysisLoading}
      />
    </div>
  );
};

export default App;
