import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TrendRadar from './TrendRadar';
import InfluencerIntelligence from './InfluencerIntelligence';
import DigitalTwin from './DigitalTwin';
import ContentStudio from './ContentStudio';
import BrandMatch from './BrandMatch';
import ViralityPredictor from './ViralityPredictor';
import TopicSelector from './TopicSelector';
import { DashboardProvider } from '../context/DashboardContext';

const tabs = [
  { id: 'overview', label: '📊 Overview' },
  { id: 'trends', label: '🌐 Trend Radar' },
  { id: 'creator-dna', label: '🧬 Creator DNA' },
  { id: 'content', label: '🎬 Content Studio' },
  { id: 'viral-battle', label: '⚔️ Viral Battle' },
  { id: 'roast', label: '🔥 Content Roast' },
  { id: 'brands', label: '🤝 Brand Match' },
  { id: 'virality', label: '📈 Virality' },
];

function DashboardContent() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6"
          >
            <TrendRadar />
            <InfluencerIntelligence />
            <DigitalTwin />
            <BrandMatch />
            <div className="sm:col-span-2">
              <ViralityPredictor />
            </div>
          </motion.div>
        );
      case 'trends':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <TrendRadar />
          </motion.div>
        );
      case 'influencer':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <InfluencerIntelligence />
          </motion.div>
        );
      case 'digital-twin':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <DigitalTwin />
          </motion.div>
        );
      case 'content':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ContentStudio />
          </motion.div>
        );
      case 'brands':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <BrandMatch />
          </motion.div>
        );
      case 'virality':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ViralityPredictor />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="dashboard" className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-neon-cyan/5 rounded-full blur-[80px] sm:blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Topic Selector */}
        <TopicSelector />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-muted-text mb-3 sm:mb-4">
            Premium Dashboard
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Your Command{' '}
            <span className="text-gradient">Center</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Everything you need to manage your creator empire in one beautiful interface.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-1 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-electric-purple to-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 text-muted-text hover:bg-white/10 border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
