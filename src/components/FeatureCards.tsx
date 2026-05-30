import { motion } from 'framer-motion';

const features = [
  {
    icon: '📊',
    title: 'Trend Discovery Engine',
    desc: 'Find emerging trends from social media before they explode. Real-time AI-powered trend analysis across all major platforms.',
    gradient: 'from-electric-purple to-purple-500',
    color: '#7C3AED',
  },
  {
    icon: '🧬',
    title: 'Digital Twin AI',
    desc: 'Create a creator personality clone that understands your voice, style, and audience. AI that thinks like you.',
    gradient: 'from-neon-cyan to-cyan-600',
    color: '#06B6D4',
  },
  {
    icon: '🎬',
    title: 'Viral Reel Generator',
    desc: 'Generate complete reel scripts, hooks, and storyboards optimized for maximum engagement and shareability.',
    gradient: 'from-pink-glow to-pink-600',
    color: '#F472B6',
  },
  {
    icon: '🎯',
    title: 'Influencer Intelligence',
    desc: 'Analyze creator performance, audience quality, authenticity scores, and growth metrics with deep AI insights.',
    gradient: 'from-purple-500 to-pink-500',
    color: '#8B5CF6',
  },
  {
    icon: '🤝',
    title: 'Brand Match AI',
    desc: 'Find perfect brand collaborations using AI-powered compatibility matching. Maximize ROI and audience resonance.',
    gradient: 'from-cyan-400 to-blue-600',
    color: '#22D3EE',
  },
  {
    icon: '📈',
    title: 'Virality Predictor',
    desc: 'Predict views, engagement, and virality score before posting. ML models trained on millions of viral posts.',
    gradient: 'from-pink-500 to-purple-600',
    color: '#EC4899',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function FeatureCards() {
  return (
    <section id="features" className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-muted-text mb-3 sm:mb-4">
            Powerful Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to{' '}
            <span className="text-gradient">Dominate</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            One platform. Infinite possibilities. CreatorOS AI combines every tool you need to create, analyze, and grow.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative glass rounded-2xl p-6 card-3d glow-card overflow-hidden"
            >
              {/* Gradient border on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${feature.color}15, transparent, ${feature.color}10)`,
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-muted-text text-sm leading-relaxed">
                  {feature.desc}
                </p>

                {/* Learn more link */}
                <div className="mt-5 flex items-center gap-2 text-sm font-medium text-muted-text group-hover:text-electric-purple transition-colors duration-300">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Hover glow effect */}
              <div
                className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-3xl"
                style={{ background: feature.color }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
