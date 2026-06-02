import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchViralStrategy, ViralStrategyResult } from '../utils/aiService';

const demoExamples = ['AI Agents', 'Cricket', 'Finance', 'Fitness', 'Startups', 'Web3'];

export default function LiveDemo() {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ViralStrategyResult | null>(null);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setStep(0);

    // Simulate AI thinking steps
    const steps = [
      'Scanning Trends...',
      'Analyzing Audience...',
      'Predicting Virality...',
      'Generating Content...',
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStep(i + 1);
    }

    const response = await fetchViralStrategy(topic);

    if (!response.success || !response.data) {
      setError(response.error || 'Unable to generate strategy right now.');
      setIsLoading(false);
      return;
    }

    setResult(response.data);
    setIsLoading(false);
  };

  const quickSelect = (example) => {
    setTopic(example);
  };

  return (
    <section id="demo" className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-muted-text mb-3 sm:mb-4">
            Live AI Demo
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Generate Viral Strategy <span className="text-gradient">In Seconds</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Enter any topic and watch our AI analyze trends, predict virality, and generate content optimized for maximum engagement.
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-8 mb-8 border border-white/10"
        >
          {/* Input Field */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-white mb-3">Enter any topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., AI Agents, Fitness trends, Crypto..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-white placeholder-muted-text focus:outline-none focus:border-electric-purple/50 focus:bg-white/[0.08] transition-all duration-300"
              disabled={isLoading}
            />
          </div>

          {/* Quick Examples */}
          <div className="mb-6">
            <p className="text-xs sm:text-sm text-muted-text mb-3">Or try examples:</p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {demoExamples.map((example) => (
                <motion.button
                  key={example}
                  onClick={() => quickSelect(example)}
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm border border-white/10 text-muted-text hover:text-white hover:border-electric-purple/50 hover:bg-white/5 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isLoading}
                >
                  {example}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <motion.button
            onClick={handleGenerate}
            disabled={!topic || isLoading}
            className="w-full bg-gradient-to-r from-electric-purple to-purple-600 text-white font-semibold py-3 sm:py-4 rounded-2xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <>
                <motion.div
                  className="w-4 h-4 rounded-full border-2 border-white border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                Processing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generate Viral Strategy
              </>
            )}
          </motion.button>
        </motion.div>

        {/* AI Thinking Animation */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-3xl p-6 sm:p-8 mb-8 border border-white/10"
            >
              <div className="space-y-4">
                {['Scanning Trends...', 'Analyzing Audience...', 'Predicting Virality...', 'Generating Content...'].map(
                  (text, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3"
                      animate={{ opacity: i < step ? 1 : 0.4 }}
                    >
                      {i < step ? (
                        <motion.div className="w-6 h-6 rounded-full bg-gradient-to-r from-electric-purple to-neon-cyan flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </motion.div>
                      ) : (
                        <motion.div
                          className="w-6 h-6 rounded-full border-2 border-electric-purple border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                      <span className={i < step ? 'text-white' : 'text-muted-text'}>{text}</span>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {result && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Metrics */}
              <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'Trend Score', value: result.trendScore, unit: '%' },
                  { label: 'Virality Score', value: result.viralityScore, unit: '%' },
                  { label: 'Audience Match', value: result.audienceMatch, unit: '%' },
                  { label: 'Best Posting Time', value: result.bestPostingTime, unit: '' },
                ].map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-2xl p-4 border border-white/10 group hover:border-electric-purple/50 transition-all"
                  >
                    <p className="text-xs sm:text-sm text-muted-text mb-2">{metric.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-gradient">
                      {metric.value}{metric.unit}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Generated Content */}
              <motion.div className="space-y-4 sm:space-y-6">
                {/* Hook */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10 group hover:border-neon-cyan/50 transition-all"
                >
                  <p className="text-xs sm:text-sm text-neon-cyan font-semibold mb-2">Generated Hook</p>
                  <p className="text-base sm:text-lg text-white leading-relaxed">{result.generatedHook}</p>
                  <motion.button
                    className="mt-3 text-xs text-electric-purple hover:text-neon-cyan transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Copy Hook →
                  </motion.button>
                </motion.div>

                {/* Reel Script */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10 group hover:border-electric-purple/50 transition-all"
                >
                  <p className="text-xs sm:text-sm text-electric-purple font-semibold mb-3">Reel Script Outline</p>
                  <ol className="space-y-2 sm:space-y-3">
                    {result.scriptOutline.map((line, i) => (
                      <li key={i} className="text-sm sm:text-base text-muted-text flex gap-3">
                        <span className="text-electric-purple font-bold">{i + 1}.</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>

                {/* Instagram Caption */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10 group hover:border-pink-glow/50 transition-all"
                >
                  <p className="text-xs sm:text-sm text-pink-glow font-semibold mb-3">Instagram Caption</p>
                  <p className="text-sm sm:text-base text-white leading-relaxed whitespace-pre-wrap">{result.instagramCaption}</p>
                </motion.div>

                {/* Hashtags */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="glass rounded-2xl p-4 sm:p-6 border border-white/10"
                >
                  <p className="text-xs sm:text-sm text-neon-cyan font-semibold mb-3">Recommended Hashtags</p>
                  <div className="flex flex-wrap gap-2">
                    {result.hashtags.map((tag, i) => (
                      <motion.span
                        key={i}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-sm text-muted-text hover:text-white hover:border-electric-purple/50 cursor-pointer transition-all"
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
