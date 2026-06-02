import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

const defaultTraits = [
  { label: 'Creator Personality', value: 'Innovative Educator', color: '#7C3AED' },
  { label: 'Tone', value: 'Professional & Approachable', color: '#06B6D4' },
  { label: 'Writing Style', value: 'Story-driven, Data-backed', color: '#F472B6' },
  { label: 'Best Posting Time', value: '7:00 PM EST', color: '#8B5CF6' },
  { label: 'Primary Audience', value: 'Tech Entrepreneurs 25-40', color: '#22D3EE' },
  { label: 'Growth Prediction', value: '+47% in 90 days', color: '#10B981' },
];

export default function DigitalTwin() {
  const { data, isLoading } = useDashboard();
  
  const traits = data
    ? [
        { label: 'Creator Personality', value: data.digitalTwin.personality, color: '#7C3AED' },
        { label: 'Tone', value: data.digitalTwin.tone, color: '#06B6D4' },
        { label: 'Writing Style', value: data.digitalTwin.writingStyle, color: '#F472B6' },
        { label: 'Best Posting Time', value: data.digitalTwin.bestPostingTime, color: '#8B5CF6' },
        { label: 'Primary Audience', value: data.digitalTwin.targetAudience, color: '#22D3EE' },
        { label: 'Growth Prediction', value: data.digitalTwin.growthPrediction, color: '#10B981' },
      ]
    : defaultTraits;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">🧬 Digital Twin AI</h3>
        <span className="text-xs text-muted-text bg-white/5 px-3 py-1 rounded-full">Synced</span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative flex-shrink-0"
        >
          <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-electric-purple via-neon-cyan to-pink-glow p-[2px]">
            <div className="w-full h-full rounded-2xl bg-dark-bg flex items-center justify-center text-5xl">
              👤
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 border-2 border-dark-bg flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-white animate-ping absolute" style={{ animationDuration: '2s' }} />
            <div className="w-3 h-3 rounded-full bg-white relative" />
          </div>
        </motion.div>

        {/* Traits */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {traits.map((trait, i) => (
            <motion.div
              key={trait.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/[0.03] rounded-xl p-3"
            >
              <div className="text-xs text-muted-text mb-1">{trait.label}</div>
              <div className="text-sm font-medium flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: trait.color }} />
                {trait.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Status bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between"
      >
        <div className="flex items-center gap-2 text-xs text-muted-text">
          {isLoading ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full bg-electric-purple"
              />
              <span className="text-electric-purple">AI Twin is learning your profile...</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              AI Twin is actively learning from your content
            </>
          )}
        </div>
        <button className="text-xs text-electric-purple hover:text-white transition-colors">
          Train AI →
        </button>
      </motion.div>
    </motion.div>
  );
}
