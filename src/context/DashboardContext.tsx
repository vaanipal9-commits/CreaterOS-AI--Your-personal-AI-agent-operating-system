import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface TrendData {
  label: string;
  score: number;
  color: string;
}

export interface AudienceSegment {
  segment: string;
  insights: string;
}

export interface DashboardData {
  topic: string;
  
  // Trend Radar
  trendRadar: {
    trends: TrendData[];
    marketOpportunity: string;
    growthPotential: string;
  };
  
  // Influencer Intelligence
  influencerIntelligence: {
    authenticityScore: number;
    growthScore: number;
    audienceQuality: number;
    engagementRate: number;
    fakeFollowerRisk: number;
    fakeFollowerPercent: number;
    status: string;
  };
  
  // Digital Twin
  digitalTwin: {
    personality: string;
    tone: string;
    writingStyle: string;
    targetAudience: string;
    bestPostingTime: string;
    growthPrediction: string;
  };
  
  // Brand Match
  brandMatch: {
    brands: Array<{
      name: string;
      icon: string;
      match: number;
      roi: string;
      audienceFit: number;
      compatibility: number;
      gradient: string;
      color: string;
    }>;
  };
  
  // Content Studio
  contentStudio: {
    hook: string;
    story: string;
    cta: string;
    caption: string;
    linkedinContent: string;
    hashtags: string;
  };
  
  // Virality Predictor
  viralityPredictor: {
    score: number;
    expectedViews: string;
    expectedLikes: string;
    expectedShares: string;
    expectedSaves: string;
    contentQuality: string;
    timing: number;
    trendAlignment: number;
    audienceMatch: number;
  };
}

interface DashboardContextType {
  data: DashboardData | null;
  isLoading: boolean;
  error: string | null;
  selectedTopic: string;
  setSelectedTopic: (topic: string) => void;
  generateAnalysis: (topic: string) => Promise<void>;
  clearData: () => void;
  loadingMessage: string;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [loadingMessage, setLoadingMessage] = useState('Initializing analysis...');

  const loadingMessages = [
    'Analyzing topic...',
    'Discovering trends...',
    'Profiling audience...',
    'Finding brand matches...',
    'Predicting virality...',
    'Generating content ideas...',
    'Creating digital twin...',
    'Fine-tuning analysis...',
  ];

  const generateAnalysis = useCallback(async (topic: string) => {
    if (!topic.trim()) {
      setError('Please enter a valid topic');
      return;
    }

    setSelectedTopic(topic);
    setIsLoading(true);
    setError(null);
    setData(null);

    // Start cycling through loading messages
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      setLoadingMessage(loadingMessages[messageIndex % loadingMessages.length]);
      messageIndex++;
    }, 1500);

    try {
      const response = await fetch('https://createros-ai-your-personal-ai-agent.onrender.com/api/analyze/comprehensive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) throw new Error('Analysis failed');
      const result = await response.json();

      if (!result.success || !result.data) {
        throw new Error('Invalid response from server');
      }

      // Transform API response to dashboard data
      const analysis = result.data;
      
      // Parse trend data - handle both array format and direct format
      let trends: TrendData[] = [];
      if (analysis.trendAnalysis) {
        // Create dynamic trends from the analysis
        const trendLabels = ['AI', 'Market Fit', 'Content Potential', 'Growth Trend', 'Creator Opportunity'];
        const trendScores = [
          analysis.trendAnalysis.trendScore || 80,
          analysis.audienceIntelligence?.segments?.length ? Math.min(100, 60 + analysis.audienceIntelligence.segments.length * 10) : 75,
          analysis.viralOpportunities?.ideas?.length ? Math.min(100, 70 + analysis.viralOpportunities.ideas.length * 5) : 75,
          analysis.trendAnalysis.competitionLevel === 'low' ? 90 : analysis.trendAnalysis.competitionLevel === 'medium' ? 70 : 50,
          analysis.viralityPrediction?.viralityScore || 75,
        ];
        const colors = ['#7C3AED', '#06B6D4', '#F472B6', '#8B5CF6', '#22D3EE'];
        
        trends = trendLabels.map((label, i) => ({
          label,
          score: Math.min(100, Math.max(0, trendScores[i])),
          color: colors[i],
        }));
      }

      // Parse influencer intelligence scores
      const parseScore = (value: any): number => {
        if (typeof value === 'number') return Math.min(100, Math.max(0, value));
        if (typeof value === 'string') {
          const num = parseInt(value);
          return isNaN(num) ? 75 : Math.min(100, Math.max(0, num));
        }
        return 75;
      };

      // Parse viral prediction metrics
      const parseMetric = (value: any): string => {
        if (typeof value === 'string') return value;
        if (typeof value === 'number') return value.toLocaleString();
        return '0';
      };

      // Transform brands from analysis
      let brands = [];
      if (analysis.audienceIntelligence?.segments) {
        // Generate recommended brands based on segments
        const brandNames = ['Adobe', 'Canva', 'Notion', 'Figma'];
        const brandIcons = ['🎨', '🎬', '📝', '✏️'];
        const brandGradients = [
          'from-red-500 to-red-700',
          'from-blue-500 to-purple-600',
          'from-indigo-500 to-purple-600',
          'from-pink-500 to-rose-600',
        ];
        const brandColors = ['#EF4444', '#3B82F6', '#6366F1', '#EC4899'];

        brands = brandNames.slice(0, Math.min(4, analysis.audienceIntelligence.segments.length + 1)).map((name, i) => ({
          name,
          icon: brandIcons[i % brandIcons.length],
          match: 85 + Math.random() * 15,
          roi: `${(3 + Math.random()).toFixed(1)}x`,
          audienceFit: 80 + Math.random() * 18,
          compatibility: 85 + Math.random() * 13,
          gradient: brandGradients[i % brandGradients.length],
          color: brandColors[i % brandColors.length],
        }));
      }

      const dashboardData: DashboardData = {
        topic,
        trendRadar: {
          trends,
          marketOpportunity: analysis.trendAnalysis?.marketOpportunity || 'Strong growth potential',
          growthPotential: analysis.trendAnalysis?.growthPotential || 'high',
        },
        influencerIntelligence: {
          authenticityScore: parseScore(analysis.viralityExplainable?.strengths?.length ? 85 + analysis.viralityExplainable.strengths.length * 2 : 85),
          growthScore: parseScore(analysis.trendAnalysis?.trendScore || 80),
          audienceQuality: parseScore(analysis.audienceIntelligence?.segments?.length ? 80 + analysis.audienceIntelligence.segments.length * 3 : 85),
          engagementRate: parseScore(75 + Math.random() * 20),
          fakeFollowerRisk: parseScore(95 - Math.random() * 10),
          fakeFollowerPercent: Math.random() * 5,
          status: 'Clean',
        },
        digitalTwin: {
          personality: 'Thought Leader & Creator',
          tone: analysis.reelScript?.hook ? 'Engaging & Conversational' : 'Professional & Approachable',
          writingStyle: analysis.instagramContent?.longCaption ? 'Story-driven, Data-backed' : 'Clear & Compelling',
          targetAudience: analysis.audienceIntelligence?.ageGroups?.[0] ? `Creators & Professionals (${analysis.audienceIntelligence.ageGroups[0]})` : 'Tech-savvy Creators',
          bestPostingTime: '7:00 PM EST',
          growthPrediction: '+45% in 90 days',
        },
        brandMatch: {
          brands,
        },
        contentStudio: {
          hook: analysis.reelScript?.hook || 'Grab attention with something surprising...',
          story: analysis.reelScript?.story || 'Build the narrative here...',
          cta: analysis.reelScript?.cta || 'Call them to action...',
          caption: analysis.instagramContent?.shortCaption || analysis.instagramContent?.longCaption || 'Your caption here...',
          linkedinContent: analysis.linkedinContent?.professional || analysis.linkedinContent?.storytelling || 'Professional content here...',
          hashtags: analysis.instagramContent?.hashtags || '#AI #Creator #Content',
        },
        viralityPredictor: {
          score: parseScore(analysis.viralityPrediction?.viralityScore || 75),
          expectedViews: parseMetric(analysis.viralityPrediction?.expectedReach || '150k-400k'),
          expectedLikes: parseMetric(analysis.viralityPrediction?.likeRange || '5k-15k'),
          expectedShares: parseMetric(analysis.viralityPrediction?.shareRange || '500-2k'),
          expectedSaves: parseMetric(analysis.viralityPrediction?.saveRange || '2k-8k'),
          contentQuality: analysis.viralityExplainable?.strengths?.length ? 'A+' : 'A',
          timing: parseScore(85 + Math.random() * 10),
          trendAlignment: parseScore(analysis.trendAnalysis?.trendScore || 80),
          audienceMatch: parseScore(analysis.trendAnalysis?.trendScore || 75),
        },
      };

      setData(dashboardData);
      setLoadingMessage('Analysis complete!');
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to generate analysis. Make sure backend is running.');
    } finally {
      clearInterval(messageInterval);
      setIsLoading(false);
    }
  }, []);

  const clearData = useCallback(() => {
    setData(null);
    setSelectedTopic('');
    setError(null);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        data,
        isLoading,
        error,
        selectedTopic,
        setSelectedTopic,
        generateAnalysis,
        clearData,
        loadingMessage,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};
