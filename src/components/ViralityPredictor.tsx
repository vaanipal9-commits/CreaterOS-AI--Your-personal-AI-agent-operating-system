import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

export default function ViralityPredictor() {
  const { data, isLoading } = useDashboard();
  
  const virality = data?.viralityPredictor || {
    score: 91,
    expectedViews: '1.3M - 3.1M',
    expectedLikes: '91k - 227k',
    expectedShares: '13k - 40k',
    expectedSaves: '27k - 68k',
    contentQuality: 'A+',
    timing: 93,
    trendAlignment: 88,
    audienceMatch: 91,
  };

  const metrics = [
    { label: 'Expected Views', value: virality.expectedViews, score: Math.min(virality.score + 5, 100), color: '#7C3AED' },
    { label: 'Expected Likes', value: virality.expectedLikes, score: Math.min(virality.score + 2, 100), color: '#06B6D4' },
    { label: 'Expected Shares', value: virality.expectedShares, score: Math.min(virality.score - 5, 100), color: '#F472B6' },
    { label: 'Expected Saves', value: virality.expectedSaves, score: Math.min(virality.score, 100), color: '#8B5CF6' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">📈 Virality Predictor</h3>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="px-4 py-2 bg-gradient-to-r from-electric-purple/20 to-neon-cyan/20 rounded-xl border border-electric-purple/20"
        >
          <div className="text-xs text-muted-text">Overall Virality</div>
          <div className="text-2xl font-bold text-gradient">{isLoading ? '...' : `${virality.score}%`}</div>
        </motion.div>
      </div>

      {/* Metrics */}
      <div className="space-y-5">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-text">{m.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">{m.value}</span>
                <span className="text-xs font-medium" style={{ color: m.color }}>{m.score}%</span>
              </div>
            </div>
            <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${m.score}%` }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                className="h-full rounded-full relative"
                style={{ background: m.color }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  style={{ clipPath: 'polygon(0 0, 30% 0, 0 100%)' }}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Virality breakdown */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Content Quality', score: virality.contentQuality },
          { label: 'Timing', score: `${virality.timing}%` },
          { label: 'Trend Alignment', score: `${virality.trendAlignment}%` },
          { label: 'Audience Match', score: `${virality.audienceMatch}%` },
        ].map((item, i) => (
          <div key={i} className="text-center">
            <div className="text-lg font-bold text-gradient">{item.score}</div>
            <div className="text-xs text-muted-text">{item.label}</div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
