import { motion } from 'framer-motion';

interface HeroProps {
  onLaunch?: () => void;
}

export default function Hero({ onLaunch }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-x-hidden pt-16 sm:pt-20 px-4 sm:px-6">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-electric-purple/20 rounded-full blur-[80px] sm:blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-neon-cyan/15 rounded-full blur-[60px] sm:blur-[100px]" />
        <div className="absolute top-1/2 right-1/3 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-pink-glow/10 rounded-full blur-[60px] sm:blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6 sm:mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs sm:text-sm text-muted-text">AI-Powered Creator Platform</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-tight"
        >
          <span className="text-white">Create Viral Content </span>
          <span className="text-gradient">Before Trends Peak</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl text-muted-text max-w-3xl mx-auto leading-relaxed px-2 sm:px-0"
        >
          Predict virality, clone your creator style, discover trends early, and generate content that outperforms competitors.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full"
        >
          <motion.button
            onClick={onLaunch}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-electric-purple to-purple-600 text-white font-semibold rounded-2xl shiny-btn hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 w-full sm:w-auto"
          >
            <span>🚀 Launch AI Report</span>
            <svg className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.button>
          <a
            href="#demo"
            className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 border border-white/10 text-white font-semibold rounded-2xl glass-hover hover:border-purple-500/30 transition-all duration-300 w-full sm:w-auto"
          >
            <span>Try Live Demo</span>
            <svg className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>

        </motion.div> 

        {/* Floating holographic AI brain visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-10 sm:mt-16 relative"
        >
          <div className="relative max-w-3xl mx-auto px-4 sm:px-0">
            {/* Main brain orb */}
            <div className="relative w-40 h-40 sm:w-64 sm:h-64 mx-auto animate-float">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-electric-purple/30 via-neon-cyan/20 to-pink-glow/30 blur-3xl animate-pulse" />
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-electric-purple/40 via-transparent to-neon-cyan/40 neon-glow ai-pulse" />
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <div className="text-4xl sm:text-6xl">🧠</div>
              </div>
              {/* Orbiting rings */}
              <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 256 256">
                <ellipse cx="128" cy="128" rx="120" ry="40" fill="none" stroke="rgba(124,58,237,0.3)" strokeWidth="1" transform="rotate(0 128 128)" />
                <ellipse cx="128" cy="128" rx="120" ry="40" fill="none" stroke="rgba(6,182,212,0.3)" strokeWidth="1" transform="rotate(60 128 128)" />
                <ellipse cx="128" cy="128" rx="120" ry="40" fill="none" stroke="rgba(244,114,182,0.2)" strokeWidth="1" transform="rotate(120 128 128)" />
              </svg>
              {/* Floating dots around the brain */}
              {['🔥', '📈', '💡', '🤝', '🎯', '⚡'].map((emoji, i) => (
                <motion.div
                  key={i}
                  className="absolute w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center text-sm sm:text-lg"
                  style={{
                    top: `${50 + 45 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                    left: `${50 + 45 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
                >
                  {emoji}
                </motion.div>
              ))}
            </div>

            {/* Connections flowing lines */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none hidden sm:block">
              <svg className="w-full h-full opacity-30" viewBox="0 0 600 400">
                <path d="M300,200 Q200,100 100,150" stroke="url(#pGrad)" strokeWidth="1.5" fill="none" opacity="0.5">
                  <animate attributeName="stroke-dashoffset" from="1000" to="0" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M300,200 Q400,300 500,250" stroke="url(#cGrad)" strokeWidth="1.5" fill="none" opacity="0.5">
                  <animate attributeName="stroke-dashoffset" from="1000" to="0" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M300,200 Q150,300 200,350" stroke="url(#pkGrad)" strokeWidth="1.5" fill="none" opacity="0.5">
                  <animate attributeName="stroke-dashoffset" from="1000" to="0" dur="3s" repeatCount="indefinite" />
                </path>
                <defs>
                  <linearGradient id="pGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                  <linearGradient id="cGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                  <linearGradient id="pkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 max-w-3xl mx-auto px-2 sm:px-0"
          >
            {[
              { label: 'Content Performance', value: '+92%' },
              { label: 'AI Predictions', value: '1M+' },
              { label: 'Trend Accuracy', value: '95%' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="glass rounded-2xl p-3 sm:p-4 hover:bg-white/[0.08] transition-all duration-300 group cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-xl sm:text-2xl font-bold text-gradient group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-xs text-muted-text mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-electric-purple to-neon-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
