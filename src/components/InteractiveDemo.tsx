import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const demoResults = {
  'Fashion': {
    trendScore: 94,
    viralityScore: 91,
    reelScript: 'OPEN ON: A mirror selfie transition. CUT TO: "Stop buying trends. START becoming them." REVEAL: Your style evolution from 2020 to now. B-ROLL: Thrift finds, outfit pivots, confidence glow-up. END CARD: "Which era was your fave? 👇"',
    caption: 'Your style is your superpower. ✨ From experimental fits to finding YOUR aesthetic — the journey is the destination. Which look are you trying this season? 🔥',
    linkedinPost: 'The creator economy is shifting. 🚀\n\nAfter analyzing 10K+ creator accounts, here\'s what\'s working in 2026:\n\n1️⃣ Authenticity > Production Value\n2️⃣ Niche Communities > Mass Followings\n3️⃣ AI Tools > Manual Workflows\n\nCreatorOS AI helped me cut content creation time by 73%. The future is here.\n\nWhat tools are you using? 👇',
    hashtags: '#FashionTrends #StyleEvolution #CreatorEconomy #FashionTech #ContentCreator #AIforCreators #TrendDiscovery #ViralFashion',
  },
  'Tech': {
    trendScore: 97,
    viralityScore: 93,
    reelScript: 'OPEN ON: Desk setup aesthetic. VO: "3 AI tools that replaced my entire team." CUT TO: Split screen demos of CreatorOS AI features. B-ROLL: Analytics dashboard, content generation, brand matching. END: "Save this for later. You\'ll thank me."',
    caption: 'Working smarter, not harder. 🤖✨ These AI tools changed the game for creators. Which one do you need most?',
    linkedinPost: 'The AI revolution in content creation is here. 📊\n\nI used to spend 20+ hours a week on:\n❌ Trend research\n❌ Content planning\n❌ Caption writing\n❌ Hashtag research\n\nNow? CreatorOS AI does it in 12 minutes.\n\nThe creators who embrace AI won\'t be replaced — they\'ll be unstoppable.\n\nWhat\'s your biggest time sink?',
    hashtags: '#AITools #TechTrends #CreatorOS #ArtificialIntelligence #ContentCreation #FutureOfWork #TechInnovation #DigitalTransformation',
  },
  'Fitness': {
    trendScore: 88,
    viralityScore: 86,
    reelScript: 'OPEN ON: Before/after split. CUT TO: "The workout routine that changed my body in 90 days." DEMO: Quick exercise transitions. B-ROLL: Progress shots, meal prep, morning routine. HOOK: "You don\'t need a gym membership."',
    caption: 'Transformations start with consistency. 💪 Day 1 vs Day 90 — the difference is showing up every single day. Ready to start YOUR journey? 🔥',
    linkedinPost: 'Health is the ultimate wealth. 🏋️‍♂️\n\nAfter 90 days of consistent training:\n✅ 12 lbs down\n✅ Energy through the roof\n✅ Mental clarity improved\n\nUsed CreatorOS AI to plan and track my content journey.\n\nThe algorithm rewards consistency. So do results.\n\nWhat\'s your fitness goal?',
    hashtags: '#FitnessTransformation #HealthTech #WorkoutMotivation #FitnessCreator #WellnessJourney #GymLife #FitnessGoals #HealthyLifestyle',
  },
  'Travel': {
    trendScore: 85,
    viralityScore: 82,
    reelScript: 'OPEN ON: Drone shot of hidden waterfall. VO: "I found the most beautiful place on Earth." CUT TO: Journey montage — flights, hikes, local food. B-ROLL: Sunset timelapse, swimming in crystal water. HOOK: "This place doesn\'t feel real."',
    caption: 'Hidden gems > tourist traps. 🌍✨ Found this paradise in a place I\'d never heard of. Where should I go next? 🗺️',
    linkedinPost: 'Location independence changed my life. 🌏\n\nWorking remotely from 23 countries taught me:\n1. Your network is your net worth\n2. Experiences > Possessions\n3. The world is smaller than you think\n\nCreatorOS AI helps me manage content while traveling.\n\nWhere\'s your dream work location?',
    hashtags: '#TravelTrends #HiddenGems #Wanderlust #TravelCreator #DigitalNomad #TravelTech #AdventureAwaits #ExploreMore',
  },
};

type Niche = keyof typeof demoResults;

export default function InteractiveDemo() {
  const [niche, setNiche] = useState<Niche>('Fashion');
  const [generating, setGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState('reel');

  const handleGenerate = useCallback(() => {
    setGenerating(true);
    setShowResults(false);
    setTimeout(() => {
      setGenerating(false);
      setShowResults(true);
    }, 2000);
  }, []);

  const result = demoResults[niche];

  const tabs = [
    { id: 'reel', label: 'Reel Script' },
    { id: 'caption', label: 'Instagram' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'hashtags', label: 'Hashtags' },
  ];

  return (
    <section id="demo" className="relative py-32">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[400px] h-[400px] bg-electric-purple/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] bg-neon-cyan/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs text-muted-text mb-4">
            Interactive Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Try CreatorOS{' '}
            <span className="text-gradient">Right Now</span>
          </h2>
          <p className="text-muted-text text-lg">
            Select your niche and watch AI work its magic.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 md:p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(['Fashion', 'Tech', 'Fitness', 'Travel'] as Niche[]).map((n) => (
                <button
                  key={n}
                  onClick={() => { setNiche(n); setShowResults(false); }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    niche === n
                      ? 'bg-gradient-to-r from-electric-purple to-purple-600 text-white shadow-lg shadow-purple-500/20'
                      : 'bg-white/5 text-muted-text hover:bg-white/10 border border-white/5'
                  }`}
                >
                  {n} {n === 'Fashion' && '👗'} {n === 'Tech' && '💻'} {n === 'Fitness' && '💪'} {n === 'Travel' && '✈️'}
                </button>
              ))}
            </div>
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="shiny-btn px-6 py-2.5 bg-gradient-to-r from-electric-purple to-purple-600 text-white font-medium rounded-xl disabled:opacity-50 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center gap-2"
            >
              {generating ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate with AI</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {generating && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-2xl p-12 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-purple via-neon-cyan to-pink-glow animate-spin" style={{ maskImage: 'radial-gradient(circle, transparent 35%, black 36%)', WebkitMaskImage: 'radial-gradient(circle, transparent 35%, black 36%)' }} />
                <div className="absolute inset-2 rounded-full bg-dark-bg flex items-center justify-center">
                  <span className="text-3xl">🧠</span>
                </div>
              </div>
              <p className="text-muted-text">AI is analyzing trends for <span className="text-white font-semibold">{niche}</span>...</p>
              <div className="flex justify-center gap-1.5 mt-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-electric-purple"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {showResults && !generating && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Score Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-xs text-muted-text uppercase tracking-wider mb-2">Trend Score</div>
                  <div className="text-5xl font-bold text-gradient">{result.trendScore}</div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 mt-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.trendScore}%` }}
                      transition={{ delay: 0.5, duration: 1 }}
                      className="h-full rounded-full bg-gradient-to-r from-electric-purple to-neon-cyan"
                    />
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-xs text-muted-text uppercase tracking-wider mb-2">Virality Score</div>
                  <div className="text-5xl font-bold text-gradient">{result.viralityScore}</div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 mt-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.viralityScore}%` }}
                      transition={{ delay: 0.6, duration: 1 }}
                      className="h-full rounded-full bg-gradient-to-r from-pink-glow to-neon-cyan"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Content Tabs */}
              <div className="glass rounded-2xl overflow-hidden">
                <div className="flex border-b border-white/5">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 px-4 py-3 text-xs font-medium transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'text-white bg-white/5 border-b-2 border-electric-purple'
                          : 'text-muted-text hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-sm text-muted-text leading-relaxed whitespace-pre-line">
                        {activeTab === 'reel' && result.reelScript}
                        {activeTab === 'caption' && result.caption}
                        {activeTab === 'linkedin' && result.linkedinPost}
                        {activeTab === 'hashtags' && result.hashtags}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
