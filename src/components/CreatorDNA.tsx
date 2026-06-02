import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CreatorDNA() {
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dnaProfile, setDnaProfile] = useState(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const mockProfile = {
      tone: { primary: 'Funny', secondary: 'Educational', score: 92 },
      style: { primary: 'Storytelling', secondary: 'Data-driven', score: 88 },
      hookStyle: 'Curiosity Gap + Question',
      audienceType: 'Tech-savvy, 18-35, Early Adopters',
      postingPersonality: 'Authentic, Relatable, Witty',
      strengths: [
        'Strong hook generation',
        'High audience engagement',
        'Trend awareness',
        'Clear CTAs',
      ],
      weaknesses: [
        'Post length could be optimized',
        'Hashtag usage inconsistent',
      ],
      dnaScore: 87,
    };

    setDnaProfile(mockProfile);
    setIsAnalyzing(false);
  };

  return (
    <section className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-muted-text mb-3 sm:mb-4">
            Creator DNA Scanner
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Analyze Your <span className="text-gradient">Creator Style</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Paste your recent content and let AI identify your unique writing style, tone, and audience connection.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
        >
          {/* Input */}
          <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10">
            <label className="block text-sm font-semibold text-white mb-4">Paste your content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste Instagram captions, LinkedIn posts, or tweets..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 sm:px-6 py-4 sm:py-6 text-white placeholder-muted-text focus:outline-none focus:border-electric-purple/50 focus:bg-white/[0.08] transition-all duration-300 min-h-[300px] resize-none"
              disabled={isAnalyzing}
            />
            <motion.button
              onClick={handleAnalyze}
              disabled={!content || isAnalyzing}
              className="w-full mt-4 bg-gradient-to-r from-neon-cyan to-cyan-600 text-white font-semibold py-3 sm:py-4 rounded-2xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Creator DNA'}
            </motion.button>
          </div>

          {/* Results */}
          <AnimatePresence>
            {dnaProfile ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-4 sm:space-y-6"
              >
                {/* DNA Score */}
                <motion.div className="glass rounded-3xl p-6 sm:p-8 border border-white/10 bg-gradient-to-br from-electric-purple/10 to-neon-cyan/10">
                  <p className="text-xs sm:text-sm text-muted-text mb-2">Creator DNA Score</p>
                  <div className="flex items-end gap-4">
                    <div className="text-4xl sm:text-5xl font-bold text-gradient">{dnaProfile.dnaScore}%</div>
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-electric-purple to-neon-cyan"
                        initial={{ width: 0 }}
                        animate={{ width: `${dnaProfile.dnaScore}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Profile Details */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10"
                >
                  <p className="text-xs sm:text-sm text-electric-purple font-semibold mb-3">Tone</p>
                  <p className="text-sm sm:text-base text-white font-medium">
                    {dnaProfile.tone.primary} + {dnaProfile.tone.secondary}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10"
                >
                  <p className="text-xs sm:text-sm text-neon-cyan font-semibold mb-3">Style</p>
                  <p className="text-sm sm:text-base text-white font-medium">
                    {dnaProfile.style.primary} + {dnaProfile.style.secondary}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10"
                >
                  <p className="text-xs sm:text-sm text-pink-glow font-semibold mb-3">Hook Style</p>
                  <p className="text-sm sm:text-base text-white font-medium">{dnaProfile.hookStyle}</p>
                </motion.div>

                {/* Strengths & Weaknesses */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10"
                >
                  <p className="text-xs sm:text-sm text-green-400 font-semibold mb-3">Strengths</p>
                  <ul className="space-y-2">
                    {dnaProfile.strengths.map((s, i) => (
                      <li key={i} className="text-xs sm:text-sm text-muted-text flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-400" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ) : (
              <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10 flex items-center justify-center min-h-[400px]">
                <p className="text-muted-text text-center">Your Creator DNA profile will appear here</p>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
