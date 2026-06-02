import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

interface RingProps {
  value: number;
  label: string;
  color: string;
  size?: number;
}

function ProgressRing({ value, label, color, size = 100 }: RingProps) {
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="6"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold"
            style={{ color }}
          >
            {value}%
          </motion.span>
        </div>
      </div>
      <span className="text-xs text-muted-text text-center max-w-[100px]">{label}</span>
    </div>
  );
}

export default function InfluencerIntelligence() {
  const { data, isLoading } = useDashboard();
  const scores = data?.influencerIntelligence || {
    authenticityScore: 94,
    growthScore: 87,
    audienceQuality: 92,
    engagementRate: 78,
    fakeFollowerRisk: 96,
    fakeFollowerPercent: 4.2,
    status: 'Clean',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-semibold">🎯 Influencer Intelligence</h3>
        {isLoading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xs text-electric-purple bg-electric-purple/10 px-3 py-1 rounded-full flex items-center gap-1"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-electric-purple animate-pulse" />
            Analyzing...
          </motion.span>
        ) : (
          <span className="text-xs text-muted-text bg-white/5 px-3 py-1 rounded-full">AI Analysis</span>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
        <ProgressRing value={Math.round(scores.authenticityScore)} label="Authenticity Score" color="#7C3AED" />
        <ProgressRing value={Math.round(scores.growthScore)} label="Growth Score" color="#06B6D4" />
        <ProgressRing value={Math.round(scores.audienceQuality)} label="Audience Quality" color="#F472B6" />
        <ProgressRing value={Math.round(scores.engagementRate)} label="Engagement Rate" color="#8B5CF6" />
        <ProgressRing value={Math.round(scores.fakeFollowerRisk)} label="Fake Follower Detection" color="#22D3EE" />
      </div>

      {/* Fake follower detail */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        className="mt-6 pt-6 border-t border-white/5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-sm font-bold">
              ⚠️
            </div>
            <div>
              <div className="text-sm font-medium">Fake Followers Detected</div>
              <div className="text-xs text-muted-text">{scores.fakeFollowerPercent.toFixed(1)}% of total following</div>
            </div>
          </div>
          <div className="text-green-400 text-sm font-medium">✅ {scores.status}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}
