
export interface SentimentDistribution {
  positive: number;
  negative: number;
  neutral: number;
}

export interface SentimentTimelinePoint {
  time: string;
  score: number;
}

export interface RecentPost {
  platform: 'Reddit' | 'Twitter' | 'StockTwits';
  author: string;
  content: string;
  score: number;
}

export interface TrendingTicker {
  ticker: string;
  mentions: number;
  sentimentChange: number;
}

export interface SentimentData {
  ticker: string;
  overallScore: number;
  distribution: SentimentDistribution;
  timeline: SentimentTimelinePoint[];
  recentPosts: RecentPost[];
  trendingTickers: TrendingTicker[];
}
