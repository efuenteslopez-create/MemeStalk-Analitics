import React from 'react';
import type { RecentPost } from '../types';
import InfoIcon from './icons/InfoIcon';

interface RecentPostsProps {
  posts: RecentPost[];
  isLoading: boolean;
}

const PostSkeleton: React.FC = () => (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700 animate-pulse">
        <div className="flex justify-between items-center mb-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        </div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
    </div>
);


const RecentPosts: React.FC<RecentPostsProps> = ({ posts, isLoading }) => {
  const getScoreColor = (score: number) => {
    if (score > 0.2) return 'bg-emerald-500/20 text-emerald-500';
    if (score < -0.2) return 'bg-red-500/20 text-red-500';
    return 'bg-yellow-500/20 text-yellow-500';
  };

  return (
    <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold p-4 border-b border-gray-200 dark:border-gray-700">Menciones Recientes</h3>
      <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-96 overflow-y-auto">
        {isLoading && Array.from({ length: 5 }).map((_, i) => <PostSkeleton key={i} />)}
        
        {!isLoading && posts.length === 0 && (
            <p className="p-4 text-center text-gray-500">No se encontraron publicaciones recientes.</p>
        )}

        {!isLoading && posts.map((post, index) => (
          <div key={index} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div className="flex justify-between items-start">
              <div className="pr-4">
                <p className="font-semibold text-light-text dark:text-dark-text">@{post.author} <span className="text-gray-500 font-normal">en {post.platform}</span></p>
                <p className="text-sm mt-1">{post.content}</p>
              </div>
              <div className="flex items-center space-x-1 relative group">
                <span className={`text-sm font-bold px-2 py-1 rounded-full whitespace-nowrap ${getScoreColor(post.score)}`}>
                  {(post.score * 100).toFixed(0)}
                </span>
                <span className="cursor-help text-gray-400 dark:text-gray-500">
                  <InfoIcon />
                </span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-60 p-2 text-xs text-white bg-black/80 dark:bg-gray-900/90 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  Esta puntuación representa el sentimiento del post, desde -100 (muy negativo) hasta +100 (muy positivo).
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPosts;