interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ViralStrategyResult {
  trendScore: number;
  viralityScore: number;
  audienceMatch: number;
  bestPostingTime: string;
  generatedHook: string;
  scriptOutline: string[];
  instagramCaption: string;
  hashtags: string[];
  caption: string;
  linkedinPost: string;
}

export interface BattleVersion {
  id: string;
  title: string;
  emoji: string;
  content: string;
  viralityScore: number;
  engagementPrediction: string;
  shareability: number;
  color: string;
  isWinner?: boolean;
}

export interface TrendPoint {
  label: string;
  score: number;
  color: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://createros-ai-your-personal-ai-agent.onrender.com/api';

async function request<T>(path: string, body?: unknown, method: 'GET' | 'POST' = 'POST'): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      return {
        success: false,
        error: payload?.error || `Request failed with status ${response.status}`,
      };
    }

    const json = (await response.json()) as ApiResponse<T>;
    return json;
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

export async function fetchViralStrategy(topic: string, niche?: string): Promise<ApiResponse<ViralStrategyResult>> {
  return request<ViralStrategyResult>('/ai/strategy', { topic, niche }, 'POST');
}

export async function fetchBattleVersions(topic: string): Promise<ApiResponse<BattleVersion[]>> {
  return request<BattleVersion[]>('/ai/battle', { topic }, 'POST');
}

export async function fetchTrendRadar(topic = 'creator economy'): Promise<ApiResponse<TrendPoint[]>> {
  return request<TrendPoint[]>(`/ai/trends?topic=${encodeURIComponent(topic)}`, undefined, 'GET');
}
