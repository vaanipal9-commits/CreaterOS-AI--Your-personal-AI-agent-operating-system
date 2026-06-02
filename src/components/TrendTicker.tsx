import { motion } from 'framer-motion';

const trendingTopics = [
  { emoji: '🔥', text: 'AI Agents', trend: '+320%' },
  { emoji: '🏏', text: 'IPL 2026', trend: '+280%' },
  { emoji: '🤖', text: 'GPT 5', trend: '+170%' },
  { emoji: '🚀', text: 'Startups', trend: '+120%' },
  { emoji: '💰', text: 'Crypto Rally', trend: '+95%' },
  { emoji: '🎬', text: 'Short Videos', trend: '+280%' },
];

export default function TrendTicker() {
  return (
    <div className="w-full bg-gradient-to-r from-electric-purple/10 via-neon-cyan/10 to-pink-glow/10 backdrop-blur-sm border-b border-white/5">
      <div className="overflow-hidden py-3 px-4 sm:px-6">
        <motion.div
          className="flex gap-8 sm:gap-12"
          animate={{ x: [0, -2000] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          {/* Render trends twice for seamless loop */}
          {[...trendingTopics, ...trendingTopics].map((topic, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-lg">{topic.emoji}</span>
              <span className="text-xs sm:text-sm font-semibold text-white">{topic.text}</span>
              <span className="text-xs text-green-400 font-bold">{topic.trend}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
