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
import Particles from './components/Particles';
import MouseGlow from './components/MouseGlow';
import Meteors from './components/Meteors';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Live trend ticker data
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

      {/* Navigation */}
      <Navbar />

      {/* Live trend ticker */}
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

      {/* Hero */}
      <Hero />

      {/* Features */}
      <FeatureCards />

      {/* How It Works */}
      <HowItWorks />

      {/* Interactive Demo */}
      <InteractiveDemo />

      {/* Dashboard */}
      <Dashboard />

      {/* Pricing */}
      <Pricing />

      {/* Footer */}
      <Footer />

      {/* AI Copilot */}
      <AICopilot />

      {/* Inject marquee keyframes */}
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
