import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

export default function TopicSelector() {
  const { generateAnalysis, isLoading, selectedTopic, error } = useDashboard();
  const [inputValue, setInputValue] = useState(selectedTopic);

  const handleGenerate = () => {
    if (inputValue.trim()) {
      generateAnalysis(inputValue);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleGenerate();
    }
  };

  const quickTopics = [
    '🎮 Gaming',
    '💼 Entrepreneurship',
    '🍕 Food & Cooking',
    '🏋️ Fitness',
    '✍️ Writing Tips',
    '🎵 Music Production',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 mb-8"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">🚀 Creator Intelligence Analysis</h2>
        <p className="text-muted-text text-sm">Enter your content niche or topic to generate AI-powered insights across all dashboard widgets.</p>
      </div>

      {/* Input Section */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter your niche or topic (e.g., 'AI tools for creators', 'sustainable fashion')..."
          disabled={isLoading}
          className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-muted-text focus:outline-none focus:border-electric-purple/50 focus:ring-1 focus:ring-electric-purple/20 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        />
        <motion.button
          onClick={handleGenerate}
          disabled={isLoading || !inputValue.trim()}
          whileHover={{ scale: isLoading ? 1 : 1.05 }}
          whileTap={{ scale: isLoading ? 1 : 0.95 }}
          className="px-6 py-3 bg-gradient-to-r from-electric-purple to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-electric-purple/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 whitespace-nowrap flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <motion.svg
                className="w-4 h-4"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1 }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </motion.svg>
              Analyzing...
            </>
          ) : (
            <>
              ✨ Generate with AI
            </>
          )}
        </motion.button>
      </div>

      {/* Loading Message */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-electric-purple/10 border border-electric-purple/30 rounded-lg text-electric-purple text-sm flex items-center gap-2"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-4 h-4 border-2 border-electric-purple/30 border-t-electric-purple rounded-full"
          />
          AI is analyzing your niche...
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
        >
          ❌ {error}
        </motion.div>
      )}

      {/* Quick Topics */}
      <div className="flex flex-wrap gap-2">
        <span className="text-xs text-muted-text">Quick topics:</span>
        {quickTopics.map((topic) => (
          <motion.button
            key={topic}
            onClick={() => {
              setInputValue(topic);
              // Auto-generate after a short delay
              setTimeout(() => generateAnalysis(topic), 100);
            }}
            disabled={isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {topic}
          </motion.button>
        ))}
      </div>

      {/* Selected Topic Display */}
      {selectedTopic && !isLoading && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 pt-4 border-t border-white/5 text-sm text-muted-text"
        >
          Currently analyzing: <span className="text-electric-purple font-semibold">{selectedTopic}</span>
        </motion.div>
      )}
    </motion.div>
  );
}
