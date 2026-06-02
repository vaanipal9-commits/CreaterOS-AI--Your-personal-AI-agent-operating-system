import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import HowItWorks from './components/HowItWorks';
import InteractiveDemo from './components/InteractiveDemo';
import Dashboard from './components/Dashboard';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import AICopilot from './components/AICopilot';
import CreatorIntelligenceReport from './components/CreatorIntelligenceReport';
import Particles from './components/Particles';
import MouseGlow from './components/MouseGlow';
import Meteors from './components/Meteors';

export default function App() {
  const [showReport, setShowReport] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const tickerItems = [
    '🔥 AI Content Creation +340%',
    '📈 Creator Economy $250B',
    '⚡ Short-form Video Dominance',
    '🎯 Nano-influencers Rising',
    '🧠 AI Digital Twins Trending',
    '💼 Brand Deals Automation',
    '📊 Data-Driven Content',
    '🚀 AI-Powered Analytics',
  ];

  if (showReport) {
    return (
      <div className="relative min-h-screen bg-dark-bg overflow-x-hidden">
        <Particles />
        <Meteors />
        <MouseGlow />
        
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-electric-purple via-neon-cyan to-pink-glow"
          style={{ scaleY, transformOrigin: 'top' }}
        />
        
        {/* Mini Navbar with back button */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/5 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <motion.button
              onClick={() => setShowReport(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-indigo-400 font-semibold flex items-center gap-2 hover:text-indigo-300"
            >
              ← Back
            </motion.button>
            <h1 className="text-xl font-bold">Creator Intelligence</h1>
            <div className="w-20" />
          </div>
        </div>
        
        <CreatorIntelligenceReport />
        
        <div className="fixed bottom-6 right-6 z-50">
          <AICopilot />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-dark-bg overflow-x-hidden">
      
      {/* Global effects */}
      <Particles />
      <Meteors />
      <MouseGlow />

      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-electric-purple via-neon-cyan to-pink-glow"
        style={{ scaleY, transformOrigin: 'top' }}
      />

      {/* Navbar with CTA */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/5 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold">CreatorOS</div>
          <motion.button
            onClick={() => setShowReport(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold"
          >
            🚀 Launch AI Report
          </motion.button>
        </div>
      </div>

      {/* Live ticker */}
      <div className="fixed top-20 left-0 right-0 z-40 overflow-hidden h-8 bg-white/[0.02] backdrop-blur-md border-y border-white/5">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-6 h-8 text-xs text-muted-text font-medium"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Sections */}
      <Hero onLaunch={() => setShowReport(true)} />
      <FeatureCards />
      <HowItWorks />
      <InteractiveDemo />
      <Dashboard />
      <Pricing />
      <Footer />

      {/* ✅ AI Copilot FIXED (Floating like ChatGPT) */}
      <div className="fixed bottom-6 right-6 z-50">
        <AICopilot />
      </div>

      {/* Marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}