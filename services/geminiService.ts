import { GoogleGenAI, Type } from "@google/genai";
import type { SentimentData, RecentPost } from '../types';

// The API key is sourced from environment variables as required by the guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const sentimentDataSchema = {
  type: Type.OBJECT,
  properties: {
    ticker: { type: Type.STRING },
    overallScore: {
      type: Type.NUMBER,
      description: "A single score from -1 (very negative) to 1 (very positive) representing the overall sentiment."
    },
    distribution: {
      type: Type.OBJECT,
      properties: {
        positive: { type: Type.NUMBER, description: "Percentage of positive sentiment." },
        negative: { type: Type.NUMBER, description: "Percentage of negative sentiment." },
        neutral: { type: Type.NUMBER, description: "Percentage of neutral sentiment." },
      },
      required: ["positive", "negative", "neutral"],
    },
    timeline: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.STRING, description: "Time label, e.g., '12:00', 'Yesterday', 'Mon'" },
          score: { type: Type.NUMBER, description: "Sentiment score at that point in time." },
        },
        required: ["time", "score"],
      },
    },
    recentPosts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          platform: { type: Type.STRING, enum: ['Reddit', 'Twitter', 'StockTwits'] },
          author: { type: Type.STRING },
          content: { type: Type.STRING },
          score: { type: Type.NUMBER, description: "Sentiment score for this specific post." },
        },
        required: ["platform", "author", "content", "score"],
      },
    },
    trendingTickers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          ticker: { type: Type.STRING },
          mentions: { type: Type.INTEGER },
          sentimentChange: { type: Type.NUMBER, description: "Percentage change in sentiment score over the last period." },
        },
        required: ["ticker", "mentions", "sentimentChange"],
      },
    },
  },
  required: ["ticker", "overallScore", "distribution", "timeline", "recentPosts", "trendingTickers"],
};

async function translateText(text: string): Promise<string> {
  if (!text) return "";
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Translate the following text to Spanish, keeping the original tone and slang if possible:\n\n"${text}"`,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Translation error:", error);
    return text; // Return original text on error
  }
}

export async function getSentimentData(ticker: string): Promise<SentimentData> {
  const prompt = `
    Analyze the recent online sentiment for the stock ticker "${ticker}". 
    Consider social media platforms like Reddit (wallstreetbets), Twitter, and StockTwits.
    Provide the following data in JSON format:
    - ticker: The stock ticker.
    - overallScore: A single sentiment score from -1 to 1.
    - distribution: Percentage breakdown of positive, negative, and neutral sentiment. The sum should be 100.
    - timeline: An array of 12 sentiment scores over the last 24 hours (every 2 hours). Use "HH:00" for time.
    - recentPosts: An array of 5 recent, relevant, and high-impact posts from different users.
    - trendingTickers: A list of 10 other tickers that are currently trending alongside "${ticker}". Include their mention count and recent sentiment change percentage.
    
    IMPORTANT: For the timeline, please provide exactly 12 data points representing the last 24 hours.
    IMPORTANT: For recentPosts, please provide exactly 5 posts.
    IMPORTANT: For trendingTickers, please provide exactly 10 tickers.
    IMPORTANT: Generate realistic but sample data for this request.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: sentimentDataSchema,
      },
    });

    const text = response.text.trim();
    // In case the response is wrapped in markdown ```json ... ```
    const sanitizedText = text.replace(/^```json\s*|```\s*$/g, '');
    const data = JSON.parse(sanitizedText) as SentimentData;

    // Translate recent posts content
    const translatedPosts = await Promise.all(
      data.recentPosts.map(async (post): Promise<RecentPost> => {
        const translatedContent = await translateText(post.content);
        return { ...post, content: translatedContent };
      })
    );
    data.recentPosts = translatedPosts;

    return data;
  } catch (error) {
    console.error("Error fetching sentiment data from Gemini API:", error);
    throw new Error('Failed to fetch sentiment data.');
  }
}

export async function getAIAnalysis(data: SentimentData): Promise<string> {
  const prompt = `
    Basado en los siguientes datos de sentimiento para el ticker "${data.ticker}", proporciona un análisis conciso, perspicaz y fácil de entender para un inversor minorista, en español.

    - Puntuación General de Sentimiento: ${data.overallScore.toFixed(2)} (de -1 a 1)
    - Distribución de Sentimiento: ${data.distribution.positive.toFixed(1)}% Positivo, ${data.distribution.negative.toFixed(1)}% Negativo, ${data.distribution.neutral.toFixed(1)}% Neutral
    - Destacados de Publicaciones Recientes:
      ${data.recentPosts.slice(0, 2).map(p => `- Una publicación en ${p.platform} por ${p.author} dice: "${p.content.substring(0, 80)}..."`).join('\n      ')}

    Tu análisis debe:
    1.  Comenzar con un resumen de una oración sobre el sentimiento actual.
    2.  Explicar brevemente qué significan la distribución y la puntuación general.
    3.  Resaltar cualquier tema o narrativa clave de las publicaciones recientes.
    4.  Concluir con una posible perspectiva, pero NO ofrezcas consejos financieros. Usa un lenguaje cauteloso como "El sentimiento actual sugiere..." o "Parece que...".
    5.  Mantener todo el análisis en alrededor de 100-150 palabras.
    6.  La respuesta debe ser exclusivamente en español.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching AI analysis from Gemini API:", error);
    return "No se pudo generar el análisis de la IA en este momento.";
  }
}