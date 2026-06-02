import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

const defaultTrends = [
  { label: 'AI', score: 97, color: '#7C3AED' },
  { label: 'Startups', score: 88, color: '#06B6D4' },
  { label: 'Finance', score: 76, color: '#F472B6' },
  { label: 'Technology', score: 93, color: '#8B5CF6' },
  { label: 'Creator Economy', score: 95, color: '#22D3EE' },
];

export default function TrendRadar() {
  const { data, isLoading } = useDashboard();
  const trends = data?.trendRadar.trends || defaultTrends;
  const marketOpportunity = data?.trendRadar.marketOpportunity || 'Strong growth potential';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">🌐 Trend Radar</h3>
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
          <span className="text-xs text-muted-text bg-white/5 px-3 py-1 rounded-full">Live</span>
        )}
      </div>

      {/* Radar visualization */}
      <div className="relative w-64 h-64 mx-auto mb-6">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          {/* Concentric rings */}
          {[1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              cx="100"
              cy="100"
              r={i * 22}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          ))}

          {/* Axis lines */}
          {[0, 1, 2, 3, 4].map((i) => {
            const angle = (i * 72 - 90) * (Math.PI / 180);
            return (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={100 + 88 * Math.cos(angle)}
                y2={100 + 88 * Math.sin(angle)}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            );
          })}

          {/* Data polygon */}
          <motion.polygon
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            points={trends
              .map((t, i) => {
                const angle = (i * 72 - 90) * (Math.PI / 180);
                const r = (t.score / 100) * 80;
                return `${100 + r * Math.cos(angle)},${100 + r * Math.sin(angle)}`;
              })
              .join(' ')}
            fill="rgba(124,58,237,0.15)"
            stroke="#7C3AED"
            strokeWidth="2"
          />

          {/* Data points */}
          {trends.map((t, i) => {
            const angle = (i * 72 - 90) * (Math.PI / 180);
            const r = (t.score / 100) * 80;
            const x = 100 + r * Math.cos(angle);
            const y = 100 + r * Math.sin(angle);
            return (
              <g key={i}>
                <motion.circle
                  initial={{ r: 0 }}
                  animate={{ r: 5 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  cx={x}
                  cy={y}
                  fill={t.color}
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="2"
                />
                <motion.circle
                  initial={{ r: 0 }}
                  animate={{ r: 12 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  cx={x}
                  cy={y}
                  fill={`${t.color}20`}
                  stroke="none"
                  className="animate-ping"
                  style={{ animationDuration: '3s', animationDelay: `${i * 0.5}s` }}
                />
                <text
                  x={100 + 100 * Math.cos(angle)}
                  y={100 + 100 * Math.sin(angle)}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#94A3B8"
                  fontSize="10"
                >
                  {t.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Trend scores list */}
      <div className="space-y-3">
        {trends.map((trend, i) => (
          <motion.div
            key={trend.label}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full" style={{ background: trend.color }} />
            <span className="text-sm text-muted-text flex-1">{trend.label}</span>
            <div className="flex-1 max-w-[120px]">
              <div className="w-full bg-white/5 rounded-full h-1.5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${trend.score}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="h-full rounded-full"
                  style={{ background: trend.color }}
                />
              </div>
            </div>
            <span className="text-sm font-semibold" style={{ color: trend.color }}>
              {trend.score}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
