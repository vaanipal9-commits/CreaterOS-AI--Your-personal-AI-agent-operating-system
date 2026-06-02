import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

const defaultBrands = [
  {
    name: 'Samsung',
    icon: '📱',
    match: 96,
    roi: '4.2x',
    audienceFit: 94,
    compatibility: 98,
    gradient: 'from-blue-500 to-blue-700',
    color: '#3B82F6',
  },
  {
    name: 'Nike',
    icon: '👟',
    match: 92,
    roi: '3.8x',
    audienceFit: 91,
    compatibility: 87,
    gradient: 'from-orange-500 to-red-600',
    color: '#F97316',
  },
  {
    name: 'Spotify',
    icon: '🎵',
    match: 89,
    roi: '3.2x',
    audienceFit: 88,
    compatibility: 93,
    gradient: 'from-green-500 to-emerald-600',
    color: '#22C55E',
  },
  {
    name: 'Adobe',
    icon: '🎨',
    match: 85,
    roi: '2.9x',
    audienceFit: 82,
    compatibility: 90,
    gradient: 'from-red-500 to-red-700',
    color: '#EF4444',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function BrandMatch() {
  const { data, isLoading } = useDashboard();
  const brands = data?.brandMatch.brands || defaultBrands;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">🤝 Brand Match AI</h3>
        {isLoading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xs text-electric-purple bg-electric-purple/10 px-3 py-1 rounded-full flex items-center gap-1"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-electric-purple animate-pulse" />
            Finding matches...
          </motion.span>
        ) : (
          <span className="text-xs text-muted-text bg-white/5 px-3 py-1 rounded-full">{brands.length} Matches Found</span>
        )}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {brands.map((brand, i) => (
          <motion.div
            key={brand.name}
            variants={item}
            className="group relative bg-white/[0.03] rounded-xl p-4 overflow-hidden hover:bg-white/[0.06] transition-all duration-300"
          >
            {/* Hover glow */}
            <div
              className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-3xl pointer-events-none"
              style={{ background: brand.color }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${brand.gradient} flex items-center justify-center text-lg`}>
                    {brand.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{brand.name}</div>
                    <div className="text-xs text-muted-text">Brand Partnership</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold" style={{ color: brand.color }}>{brand.match}%</div>
                  <div className="text-xs text-muted-text">Match</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="text-xs text-muted-text">Expected ROI</div>
                  <div className="text-sm font-semibold text-white">{brand.roi}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-text">Audience Fit</div>
                  <div className="flex items-center gap-1">
                    <div className="w-full bg-white/5 rounded-full h-1.5 max-w-[60px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${brand.audienceFit}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: brand.color }}
                      />
                    </div>
                    <span className="text-xs font-medium" style={{ color: brand.color }}>{brand.audienceFit}%</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-text">Compatibility</div>
                  <div className="flex items-center gap-1">
                    <div className="w-full bg-white/5 rounded-full h-1.5 max-w-[60px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${brand.compatibility}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.15 }}
                        className="h-full rounded-full"
                        style={{ background: brand.color }}
                      />
                    </div>
                    <span className="text-xs font-medium" style={{ color: brand.color }}>{brand.compatibility}%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
