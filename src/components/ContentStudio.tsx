import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

export default function ContentStudio() {
  const { data, isLoading } = useDashboard();
  const [activeTab, setActiveTab] = useState('hook');
  const [displayedText, setDisplayedText] = useState('');

  const defaultContent = {
    hook: 'Grab attention with something surprising...',
    story: 'Build the narrative here...',
    cta: 'Call them to action...',
    caption: 'Your caption here...',
    linkedin: 'Professional content here...',
    hashtags: '#AI #Creator #Content',
  };

  const contentData = data?.contentStudio || {
    hook: defaultContent.hook,
    story: defaultContent.story,
    cta: defaultContent.cta,
    caption: defaultContent.caption,
    linkedinContent: defaultContent.linkedin,
    hashtags: defaultContent.hashtags,
  };

  const tabs = [
    { id: 'hook', label: '🔥 Hook', key: 'hook' },
    { id: 'story', label: '📖 Story', key: 'story' },
    { id: 'cta', label: '🎯 CTA', key: 'cta' },
    { id: 'caption', label: '📝 Caption', key: 'caption' },
    { id: 'linkedin', label: '💼 LinkedIn', key: 'linkedinContent' },
    { id: 'hashtags', label: '#️⃣ Hashtags', key: 'hashtags' },
  ];

  const typeText = useCallback((text: string) => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, []);

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    const tab = tabs.find(t => t.id === id);
    if (tab) {
      const content = contentData[tab.key as keyof typeof contentData] || defaultContent[tab.key as keyof typeof defaultContent];
      typeText(String(content));
    }
  };

  // Auto-display first tab content when data loads
  const activeTabData = tabs.find(t => t.id === activeTab);
  if (activeTabData && !displayedText && data) {
    const content = contentData[activeTabData.key as keyof typeof contentData];
    setTimeout(() => typeText(String(content)), 300);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">🎬 Content Studio</h3>
        {isLoading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xs text-electric-purple bg-electric-purple/10 px-3 py-1 rounded-full flex items-center gap-1"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-electric-purple animate-pulse" />
            Generating...
          </motion.span>
        ) : (
          <span className="text-xs text-muted-text bg-white/5 px-3 py-1 rounded-full">AI Generated</span>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            disabled={isLoading || !data}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-electric-purple to-purple-600 text-white'
                : 'bg-white/5 text-muted-text hover:bg-white/10'
            } disabled:opacity-50`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content display */}
      <div className="bg-white/[0.03] rounded-xl p-5 min-h-[180px] relative">
        {!data ? (
          <p className="text-sm text-muted-text">Select a topic above to generate content...</p>
        ) : isLoading ? (
          <div className="flex items-center justify-center h-20">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
              <svg className="w-6 h-6 text-electric-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </motion.div>
          </div>
        ) : displayedText ? (
          <p className="text-sm text-muted-text whitespace-pre-line leading-relaxed">
            {displayedText}
          </p>
        ) : (
          <p className="text-sm text-muted-text">Select a content type above to generate...</p>
        )}
      </div>
    </motion.div>
  );
}
