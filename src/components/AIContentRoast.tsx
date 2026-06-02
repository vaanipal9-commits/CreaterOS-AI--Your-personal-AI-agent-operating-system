import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RoastResult {
  overallScore: number;
  issues: Array<{ emoji: string; issue: string; severity: string; desc: string }>;
  improved: string;
}

export default function AIContentRoast() {
  const [content, setContent] = useState('');
  const [isRoasting, setIsRoasting] = useState(false);
  const [roastResult, setRoastResult] = useState<RoastResult | null>(null);
  const [error, setError] = useState('');

  const handleRoast = async () => {
    if (!content.trim()) {
      setError('Please paste some content');
      return;
    }
    
    setIsRoasting(true);
    setError('');

    try {
      const response = await fetch('https://createros-ai-your-personal-ai-agent.onrender.com/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error('API Error');
      const result = await response.json();
      
      if (result.success) {
        setRoastResult(result.data);
      } else {
        setError(result.error || 'Failed to roast');
      }
    } catch (err) {
      setError('Backend not running. Start it with: cd backend && npm run dev');
      console.error('Roast error:', err);
    } finally {
      setIsRoasting(false);
    }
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
            AI Content Roast
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Get Honest <span className="text-gradient">Content Feedback</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Paste your post and let AI give you brutal, honest feedback on what's working and what needs fixing.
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
              placeholder="Paste your post, caption, or content..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 sm:px-6 py-4 sm:py-6 text-white placeholder-muted-text focus:outline-none focus:border-electric-purple/50 focus:bg-white/[0.08] transition-all duration-300 min-h-[300px] resize-none"
              disabled={isRoasting}
            />
            <motion.button
              onClick={handleRoast}
              disabled={!content || isRoasting}
              className="w-full mt-4 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold py-3 sm:py-4 rounded-2xl hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isRoasting ? 'Analyzing...' : 'Roast My Content'}
            </motion.button>
            {error && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Results */}
          <AnimatePresence>
            {roastResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-4 sm:space-y-6"
              >
                {/* Score */}
                <motion.div className="glass rounded-3xl p-6 sm:p-8 border border-white/10 bg-gradient-to-br from-red-500/10 to-pink-500/10">
                  <p className="text-xs sm:text-sm text-muted-text mb-2">Content Score</p>
                  <div className="flex items-end gap-4">
                    <div className="text-4xl sm:text-5xl font-bold text-gradient">{roastResult.overallScore}%</div>
                    <div className="text-xs sm:text-sm text-muted-text">Room for improvement</div>
                  </div>
                </motion.div>

                {/* Issues */}
                <div className="space-y-3 sm:space-y-4">
                  {roastResult.issues.map((issue, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`glass rounded-2xl p-4 sm:p-5 border-l-4 ${
                        issue.severity === 'high'
                          ? 'border-l-red-500 bg-red-500/5'
                          : issue.severity === 'medium'
                          ? 'border-l-yellow-500 bg-yellow-500/5'
                          : 'border-l-blue-500 bg-blue-500/5'
                      }`}
                    >
                      <div className="flex gap-3">
                        <span className="text-2xl">{issue.emoji}</span>
                        <div>
                          <p className="font-semibold text-white text-sm sm:text-base">{issue.issue}</p>
                          <p className="text-xs sm:text-sm text-muted-text mt-1">{issue.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10 flex items-center justify-center min-h-[400px]">
                <p className="text-muted-text text-center">Roast results will appear here</p>
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Improved Version */}
        <AnimatePresence>
          {roastResult && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 sm:mt-12 glass rounded-3xl p-6 sm:p-8 border border-white/10"
            >
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">✨ Improved Version</h3>
              <div className="bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/10 mb-4 sm:mb-6">
                <p className="text-sm sm:text-base text-white leading-relaxed whitespace-pre-wrap">{roastResult.improved}</p>
              </div>
              <motion.button
                className="w-full bg-gradient-to-r from-electric-purple to-neon-cyan text-white font-semibold py-3 sm:py-4 rounded-2xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Copy Improved Version
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
