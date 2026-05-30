import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const contentResults: Record<string, string> = {
  hook: "Stop scrolling. This one tip will 10x your content game. 🛑",
  story: "I spent 3 years building my audience the hard way.\n\nPosting daily. Engaging every comment. Testing every format.\n\nThen I discovered something that changed everything.\n\nCreatorOS AI.\n\nNow I create in 12 minutes what used to take 12 hours.\n\nThe algorithm rewards consistency. AI gives you consistency.\n\nThis is the new creator economy. 🚀",
  cta: "Double tap if this resonated 💜\nSave for later 📌\nShare with a creator who needs this 🔄\nFollow for more AI content tips 👉",
  caption: "The secret to viral content isn't luck — it's data. 📊\n\nAfter analyzing 10,000+ viral posts, here's what I found:\n\n1️⃣ First 3 seconds make or break you\n2️⃣ Stories sell. Features tell.\n3️⃣ Every post needs ONE clear takeaway\n4️⃣ Engagement bait is dead — value is king\n\nCreatorOS AI helped me apply these principles and my engagement jumped 340%.\n\nWhat's your biggest content struggle? 👇",
  linkedin: "The creator economy is undergoing a massive transformation. 🚀\n\nHere's what I've learned after helping 500+ creators optimize their content strategy:\n\n1️⃣ AI isn't replacing creators — it's supercharging them\n2️⃣ The most successful creators treat content like a product\n3️⃣ Data-driven creativity beats guessing every time\n4️⃣ Consistency > Perfection\n5️⃣ Niche down to level up\n\nCreatorOS AI is the operating system for this new era.\n\nWhat's your take on AI in content creation?\n\n👇👇👇",
  hashtags: "#ContentCreation #AITools #CreatorEconomy #ViralContent #SocialMediaStrategy #ContentMarketing #CreatorOS #DigitalCreators #GrowthHacking #ContentTips",
};

export default function ContentStudio() {
  const [activeTab, setActiveTab] = useState('hook');
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState('');

  const tabs = [
    { id: 'hook', label: '🔥 Hook' },
    { id: 'story', label: '📖 Story' },
    { id: 'cta', label: '🎯 CTA' },
    { id: 'caption', label: '📝 Caption' },
    { id: 'linkedin', label: '💼 LinkedIn' },
    { id: 'hashtags', label: '#️⃣ Hashtags' },
  ];

  const typeText = useCallback((text: string) => {
    setIsTyping(true);
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 15);
    return () => clearInterval(interval);
  }, []);

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    typeText(contentResults[id]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">🎬 Content Studio</h3>
        <span className="text-xs text-muted-text bg-white/5 px-3 py-1 rounded-full">AI Generated</span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-electric-purple to-purple-600 text-white'
                : 'bg-white/5 text-muted-text hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content display */}
      <div className="bg-white/[0.03] rounded-xl p-5 min-h-[180px] relative">
        {displayedText ? (
          <p className="text-sm text-muted-text whitespace-pre-line leading-relaxed">
            {displayedText}
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-0.5 h-4 bg-electric-purple ml-0.5"
              />
            )}
          </p>
        ) : (
          <p className="text-sm text-muted-text">Select a content type above to generate...</p>
        )}

        {/* Regenerate button */}
        {displayedText && !isTyping && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => handleTabChange(activeTab)}
            className="mt-4 text-xs text-electric-purple hover:text-white transition-colors flex items-center gap-1"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Regenerate
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
