import { motion } from 'framer-motion';
import { useState } from 'react';

const battleVersions = [
  {
    id: 'safe',
    title: 'Safe Version',
    emoji: '🛡️',
    content: 'Check out this amazing AI tool I found. It helps with content creation. Pretty cool!',
    viralityScore: 45,
    engagementPrediction: '2.3K',
    shareability: 34,
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'trending',
    title: 'Trending Version',
    emoji: '🚀',
    content: 'This AI tool is changing how creators work. I\'ve been using it for 2 weeks and my engagement is up 300%. Not exaggerating.',
    viralityScore: 78,
    engagementPrediction: '12.5K',
    shareability: 72,
    color: 'from-purple-500 to-purple-600',
    isWinner: true,
  },
  {
    id: 'aggressive',
    title: 'Aggressive Viral',
    emoji: '🔥',
    content: '🚨 If you\'re NOT using this AI tool in 2024, you\'re getting outplayed. Your competitors already are. Your move. 🔥',
    viralityScore: 92,
    engagementPrediction: '28.7K',
    shareability: 89,
    color: 'from-red-500 to-red-600',
  },
];

export default function ViralBattle() {
  const [selectedVersion, setSelectedVersion] = useState('trending');

  return (
    <section className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-muted-text mb-3 sm:mb-4">
            Viral Battle Mode
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-gradient">Virality Level</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Compare three versions of your content and see which strategy wins based on virality potential.
          </p>
        </motion.div>

        {/* Battle Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {battleVersions.map((version, i) => (
            <motion.div
              key={version.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedVersion(version.id)}
              className={`relative rounded-3xl p-6 sm:p-8 cursor-pointer transition-all duration-300 group ${
                selectedVersion === version.id
                  ? `bg-gradient-to-br ${version.color} border-2 border-white shadow-2xl`
                  : 'glass border border-white/10 hover:border-white/20'
              }`}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Winner Badge */}
              {version.isWinner && (
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black text-xs font-bold rounded-full shadow-lg"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🏆 WINNER
                </motion.div>
              )}

              {/* Header */}
              <div className="mb-4 sm:mb-6">
                <div className="flex items-center gap-3 mb-2 sm:mb-3">
                  <span className="text-3xl sm:text-4xl">{version.emoji}</span>
                  <h3 className={`text-lg sm:text-xl font-bold ${selectedVersion === version.id ? 'text-white' : 'text-white'}`}>
                    {version.title}
                  </h3>
                </div>
              </div>

              {/* Content Preview */}
              <p className={`text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 ${selectedVersion === version.id ? 'text-white' : 'text-muted-text'}`}>
                "{version.content}"
              </p>

              {/* Metrics */}
              <motion.div className="space-y-3 sm:space-y-4">
                {/* Virality Score */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-xs sm:text-sm font-semibold ${selectedVersion === version.id ? 'text-white' : 'text-muted-text'}`}>
                      Virality Score
                    </span>
                    <span className={`text-lg sm:text-xl font-bold ${selectedVersion === version.id ? 'text-white' : 'text-gradient'}`}>
                      {version.viralityScore}%
                    </span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${selectedVersion === version.id ? 'bg-white/20' : 'bg-white/10'}`}>
                    <motion.div
                      className={`h-full bg-gradient-to-r ${version.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${version.viralityScore}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                    />
                  </div>
                </div>

                {/* Engagement Prediction */}
                <div className="flex justify-between items-center">
                  <span className={`text-xs sm:text-sm font-semibold ${selectedVersion === version.id ? 'text-white' : 'text-muted-text'}`}>
                    Engagement Prediction
                  </span>
                  <span className={`font-bold ${selectedVersion === version.id ? 'text-white' : 'text-electric-purple'}`}>
                    {version.engagementPrediction}
                  </span>
                </div>

                {/* Shareability */}
                <div className="flex justify-between items-center">
                  <span className={`text-xs sm:text-sm font-semibold ${selectedVersion === version.id ? 'text-white' : 'text-muted-text'}`}>
                    Shareability
                  </span>
                  <span className={`font-bold ${selectedVersion === version.id ? 'text-white' : 'text-neon-cyan'}`}>
                    {version.shareability}%
                  </span>
                </div>
              </motion.div>

              {/* Select Button */}
              {selectedVersion === version.id && (
                <motion.button
                  className="w-full mt-6 sm:mt-8 bg-white/20 text-white font-semibold py-2 sm:py-3 rounded-xl hover:bg-white/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Use This Version
                </motion.button>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Battle Insights */}
        {selectedVersion && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 sm:mt-16 glass rounded-3xl p-6 sm:p-8 border border-white/10"
          >
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Why This Version Wins</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                { icon: '✓', title: 'Strong Hook', desc: 'Immediate attention grabber' },
                { icon: '⚡', title: 'Trend Relevance', desc: 'Matches current AI discussions' },
                { icon: '→', title: 'Clear CTA', desc: 'Encourages action' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-3"
                >
                  <span className="text-2xl text-green-400">{item.icon}</span>
                  <div>
                    <p className="font-semibold text-white text-sm sm:text-base">{item.title}</p>
                    <p className="text-xs sm:text-sm text-muted-text">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
