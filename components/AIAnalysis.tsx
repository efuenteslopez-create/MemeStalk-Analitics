
import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

interface AIAnalysisProps {
  analysis: string | null;
  isLoading: boolean;
}

const AIAnalysis: React.FC<AIAnalysisProps> = ({ analysis, isLoading }) => {
  return (
    <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <SparklesIcon />
        <span className="ml-2">Análisis de IA</span>
      </h3>
      {isLoading && (
        <div className="space-y-2 animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
        </div>
      )}
      {!isLoading && analysis && (
        <p className="text-light-text dark:text-dark-text whitespace-pre-wrap">{analysis}</p>
      )}
      {!isLoading && !analysis && (
        <p className="text-gray-500">No hay análisis de IA disponible.</p>
      )}
    </div>
  );
};

export default AIAnalysis;
