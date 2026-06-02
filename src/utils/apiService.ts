/**
 * TrendTwin AI - API Service Layer
 * Handles integration with Gemini/OpenAI APIs
 */

const API_CONFIG = {
  baseURL: process.env.VITE_API_BASE_URL || 'https://createros-ai-your-personal-ai-agent.onrender.com/api',
  timeout: 30000,
};

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Virality Prediction Service
export const viralityService = {
  async predictVirality(topic: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/virality/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Virality prediction error:', error);
      return { success: false, error: 'Failed to predict virality' };
    }
  },

  async generateViralStrategy(topic: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/virality/strategy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Strategy generation error:', error);
      return { success: false, error: 'Failed to generate strategy' };
    }
  },
};

// Content Generation Service
export const contentService = {
  async generateHook(topic: string, style?: string): Promise<ApiResponse<string>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/content/hook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Hook generation error:', error);
      return { success: false, error: 'Failed to generate hook' };
    }
  },

  async generateReelScript(topic: string, duration: number = 30): Promise<ApiResponse<string[]>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/content/reel-script`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, duration }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Reel script generation error:', error);
      return { success: false, error: 'Failed to generate script' };
    }
  },

  async generateCaption(topic: string, platform: string = 'instagram'): Promise<ApiResponse<string>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/content/caption`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Caption generation error:', error);
      return { success: false, error: 'Failed to generate caption' };
    }
  },

  async generateHashtags(topic: string, count: number = 10): Promise<ApiResponse<string[]>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/content/hashtags`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, count }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Hashtag generation error:', error);
      return { success: false, error: 'Failed to generate hashtags' };
    }
  },
};

// Creator DNA Service
export const creatorDnaService = {
  async analyzeCreatorStyle(contentSamples: string[]): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/creator-dna/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentSamples }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Creator DNA analysis error:', error);
      return { success: false, error: 'Failed to analyze creator style' };
    }
  },

  async generateInCreatorStyle(topic: string, dnaProfile: any): Promise<ApiResponse<string>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/creator-dna/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, dnaProfile }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Creator style generation error:', error);
      return { success: false, error: 'Failed to generate content' };
    }
  },
};

// Viral Battle Service
export const battleService = {
  async generateBattleVersions(topic: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/battle/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Battle generation error:', error);
      return { success: false, error: 'Failed to generate versions' };
    }
  },

  async scoreVersion(content: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/battle/score`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Version scoring error:', error);
      return { success: false, error: 'Failed to score version' };
    }
  },
};

// Content Roast Service
export const roastService = {
  async roastContent(content: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/roast/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Content roast error:', error);
      return { success: false, error: 'Failed to roast content' };
    }
  },

  async improveContent(content: string): Promise<ApiResponse<string>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/roast/improve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Content improvement error:', error);
      return { success: false, error: 'Failed to improve content' };
    }
  },
};

// Trend Service
export const trendService = {
  async getTrendingTopics(limit: number = 20): Promise<ApiResponse<any[]>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/trends?limit=${limit}`);

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Trend fetching error:', error);
      return { success: false, error: 'Failed to fetch trends' };
    }
  },

  async analyzeTrend(topic: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/trends/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Trend analysis error:', error);
      return { success: false, error: 'Failed to analyze trend' };
    }
  },
};

// Brand Matching Service
export const brandService = {
  async findBrandMatches(creatorProfile: any): Promise<ApiResponse<any[]>> {
    try {
      const response = await fetch(`${API_CONFIG.baseURL}/brands/match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ creatorProfile }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error('Brand matching error:', error);
      return { success: false, error: 'Failed to find matches' };
    }
  },
};

export default {
  viralityService,
  contentService,
  creatorDnaService,
  battleService,
  roastService,
  trendService,
  brandService,
};
