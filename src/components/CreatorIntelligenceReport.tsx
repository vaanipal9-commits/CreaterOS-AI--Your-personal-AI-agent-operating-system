import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnalysisData {
  topic: string;
  trendAnalysis: {
    trendScore: number;
    growthPotential: string;
    competitionLevel: string;
    marketOpportunity: string;
    why: string;
  };
  audienceIntelligence: {
    segments: string[];
    ageGroups: string[];
    interests: string[];
    painPoints: string[];
    motivations: string[];
  };
  viralOpportunities: {
    ideas: Array<{ idea: string; angle: string; hook: string }>;
  };
  reelScript: {
    hook: string;
    story: string;
    cta: string;
    visualDirections: string[];
    brollSuggestions: string[];
  };
  instagramContent: {
    longCaption: string;
    shortCaption: string;
    ctaVersion: string;
    hashtags: string;
  };
  linkedinContent: {
    professional: string;
    storytelling: string;
  };
  viralityPrediction: {
    expectedReach: string;
    likeRange: string;
    shareRange: string;
    saveRange: string;
    viralityScore: number;
    reasoning: string;
  };
  viralityExplainable: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    riskFactors: string[];
  };
}

const LoadingStages = ({ stage }: { stage: number }) => {
  const stages = [
    'Scanning Trends...',
    'Analyzing Audience...',
    'Building Creator DNA...',
    'Generating Viral Strategy...',
    'Predicting Virality...',
  ];

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="mb-6 animate-spin text-4xl">⚙️</div>
      <div className="space-y-2">
        {stages.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: i <= stage ? 1 : 0.3 }}
            className={`text-sm ${i === stage ? 'text-indigo-400 font-semibold' : 'text-muted-text'}`}
          >
            {i <= stage ? '✓' : '○'} {s}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const StatCard = ({ label, value, color = 'indigo' }: { label: string; value: string | number; color?: string }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="bg-card-bg border border-card-border rounded-lg p-4 text-center"
  >
    <p className="text-muted-text text-sm mb-2">{label}</p>
    <p className={`text-2xl font-bold text-${color}-400`}>{value}</p>
  </motion.div>
);

export default function CreatorIntelligenceReport() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [data, setData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const handleAnalyze = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic');
      return;
    }

    setLoading(true);
    setError('');
    setLoadingStage(0);

    try {
      const stages = [0, 1, 2, 3, 4];
      for (const s of stages) {
        setLoadingStage(s);
        await new Promise((r) => setTimeout(r, 500));
      }

      const response = await fetch('https://createros-ai-your-personal-ai-agent.onrender.com/api/analyze/comprehensive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) throw new Error('Failed to analyze topic');

      const result = await response.json();
      setData(result.data);
    } catch (err: any) {
      setError(err.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-black pt-24 pb-12 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-2">
            Analyzing <span className="text-gradient">{topic}</span>
          </h1>
          <p className="text-muted-text text-center mb-12">
            Our AI is building your comprehensive creator intelligence report...
          </p>
          <LoadingStages stage={loadingStage} />
        </div>
      </motion.div>
    );
  }

  if (!data || !data.trendAnalysis) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-black pt-24 pb-12 px-4"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
              Creator <span className="text-gradient">Intelligence Report</span>
            </h1>
            <p className="text-muted-text text-lg">
              Enter any topic to get a comprehensive analysis including trends, audience intelligence, viral opportunities, and content recommendations.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card-bg border border-card-border rounded-lg p-6"
          >
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setError('');
                }}
                onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
                placeholder="Enter topic (e.g., AI Agents, Travel, Fitness, Cricket, Startups)"
                className="flex-1 bg-input-bg border border-input-border rounded-lg px-4 py-3 text-white placeholder-muted-text focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAnalyze}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold"
              >
                ➤ Analyze
              </motion.button>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </motion.div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🔍', title: 'Trend Analysis', desc: 'Get trend scores and market opportunities' },
              { icon: '👥', title: 'Audience Intel', desc: 'Understand your target audience segments' },
              { icon: '🚀', title: 'Viral Strategy', desc: '10+ content ideas with viral predictions' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card-bg border border-card-border rounded-lg p-6 text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-text text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'audience', label: '👥 Audience' },
    { id: 'viral', label: '🚀 Viral Ideas' },
    { id: 'reel', label: '🎬 Reel Script' },
    { id: 'instagram', label: '📸 Instagram' },
    { id: 'linkedin', label: '💼 LinkedIn' },
    { id: 'virality', label: '📈 Virality' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black pt-24 pb-12 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-gradient">{data.topic}</span> Intelligence Report
          </h1>
          <p className="text-muted-text">
            Complete creator strategy powered by AI
          </p>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-card-bg border border-card-border text-muted-text hover:text-white'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Trend Analysis */}
              <motion.div className="bg-card-bg border border-card-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">📊 Trend Analysis</h3>
                <div className="space-y-4">
                  <StatCard
                    label="Trend Score"
                    value={`${data.trendAnalysis.trendScore}/100`}
                  />
                  <StatCard
                    label="Growth Potential"
                    value={data.trendAnalysis.growthPotential.toUpperCase()}
                  />
                  <StatCard
                    label="Competition"
                    value={data.trendAnalysis.competitionLevel.toUpperCase()}
                  />
                  <div className="bg-black rounded p-3 border border-card-border">
                    <p className="text-sm text-muted-text mb-1">Market Opportunity</p>
                    <p className="text-white text-sm">{data.trendAnalysis.marketOpportunity}</p>
                  </div>
                </div>
              </motion.div>

              {/* Virality Prediction */}
              <motion.div className="bg-card-bg border border-card-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">🚀 Virality Prediction</h3>
                <div className="space-y-4">
                  <StatCard
                    label="Virality Score"
                    value={`${data.viralityPrediction.viralityScore}/100`}
                    color="green"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-black rounded p-3 border border-card-border">
                      <p className="text-xs text-muted-text mb-1">Expected Reach</p>
                      <p className="text-indigo-400 font-semibold">{data.viralityPrediction.expectedReach}</p>
                    </div>
                    <div className="bg-black rounded p-3 border border-card-border">
                      <p className="text-xs text-muted-text mb-1">Likes Range</p>
                      <p className="text-indigo-400 font-semibold">{data.viralityPrediction.likeRange}</p>
                    </div>
                  </div>
                  <div className="bg-black rounded p-3 border border-card-border">
                    <p className="text-sm text-muted-text mb-1">Why This Score</p>
                    <p className="text-white text-sm">{data.viralityPrediction.reasoning}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'audience' && (
            <motion.div
              key="audience"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[
                { title: 'Audience Segments', items: data.audienceIntelligence.segments },
                { title: 'Age Groups', items: data.audienceIntelligence.ageGroups },
                { title: 'Interests', items: data.audienceIntelligence.interests },
                { title: 'Pain Points', items: data.audienceIntelligence.painPoints },
                { title: 'Motivations', items: data.audienceIntelligence.motivations },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card-bg border border-card-border rounded-lg p-6"
                >
                  <h3 className="font-bold mb-4">{section.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {section.items.map((item, j) => (
                      <span
                        key={j}
                        className="bg-indigo-600/20 text-indigo-300 px-3 py-1 rounded-full text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'viral' && (
            <motion.div
              key="viral"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {data.viralOpportunities.ideas.slice(0, 10).map((idea, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card-bg border border-card-border rounded-lg p-6"
                >
                  <p className="text-indigo-400 font-semibold mb-2">Idea #{i + 1}</p>
                  <p className="font-bold mb-3">{idea.idea}</p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-muted-text mb-1">Angle</p>
                      <p className="text-sm text-white">{idea.angle}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-text mb-1">Hook</p>
                      <p className="text-sm text-green-400">"{idea.hook}"</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'reel' && (
            <motion.div
              key="reel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {[
                { title: '🔥 Hook', content: data.reelScript.hook },
                { title: '📖 Story', content: data.reelScript.story },
                { title: '📢 CTA', content: data.reelScript.cta },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card-bg border border-card-border rounded-lg p-6"
                >
                  <h3 className="text-lg font-bold mb-3">{section.title}</h3>
                  <p className="text-white whitespace-pre-wrap">{section.content}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'instagram' && (
            <motion.div
              key="instagram"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {[
                { title: '📝 Long Caption', content: data.instagramContent.longCaption },
                { title: '⚡ Short Caption', content: data.instagramContent.shortCaption },
                { title: '🎯 CTA Version', content: data.instagramContent.ctaVersion },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card-bg border border-card-border rounded-lg p-6"
                >
                  <h3 className="font-bold mb-3">{section.title}</h3>
                  <p className="text-white whitespace-pre-wrap mb-4">{section.content}</p>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-card-bg border border-card-border rounded-lg p-6"
              >
                <h3 className="font-bold mb-3">🏷️ Hashtags</h3>
                <p className="text-indigo-300 whitespace-pre-wrap">{data.instagramContent.hashtags}</p>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'linkedin' && (
            <motion.div
              key="linkedin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[
                { title: '👔 Professional', content: data.linkedinContent.professional },
                { title: '📖 Storytelling', content: data.linkedinContent.storytelling },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card-bg border border-card-border rounded-lg p-6"
                >
                  <h3 className="font-bold mb-3">{section.title}</h3>
                  <p className="text-white whitespace-pre-wrap">{section.content}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'virality' && (
            <motion.div
              key="virality"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[
                { title: '💪 Strengths', items: data.viralityExplainable.strengths, color: 'green' },
                { title: '⚠️ Weaknesses', items: data.viralityExplainable.weaknesses, color: 'red' },
                { title: '🎯 Opportunities', items: data.viralityExplainable.opportunities, color: 'blue' },
                { title: '⚡ Risk Factors', items: data.viralityExplainable.riskFactors, color: 'yellow' },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card-bg border border-card-border rounded-lg p-6"
                >
                  <h3 className="font-bold mb-4">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="text-indigo-400 mt-1">→</span>
                        <span className="text-white text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4 justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setData(null)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
          >
            ➤ Analyze Another Topic
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-card-bg border border-card-border text-white px-6 py-3 rounded-lg font-semibold hover:bg-card-bg/80 flex items-center gap-2"
          >
            ⬇️ Save Report
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
