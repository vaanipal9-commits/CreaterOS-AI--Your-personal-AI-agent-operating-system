import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quickActions = [
  'What should I post today?',
  'Which trend should I target?',
  'Which brand fits me?',
];

const responses: Record<string, string> = {
  'What should I post today?': "Based on your audience and current trends, I recommend a **behind-the-scenes tech setup** video showing how you use AI tools. The 'day in the life' format is trending with 340% above average engagement this week. 🚀",
  'Which trend should I target?': "**AI in Content Creation** is currently peaking with a 97 trend score. The 'AI Workflow' niche has 890K+ searches and low competition. This is your sweet spot! 📊",
  'Which brand fits me?': "Based on your Digital Twin analysis, **Samsung** (96% match) and **Adobe** (89% match) are your top brand fits. Your audience overlaps 78% with their target demographics. 🤝",
};

export default function AICopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; text: string }[]>([
    { role: 'bot', text: "Hey! I'm your AI Copilot. Ask me anything about your content strategy! 🚀" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text: string) => {
    const msg = text || input;
    if (!msg.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = responses[msg] || "Great question! Let me analyze the data... Based on your profile, I'd recommend focusing on trending tech content this week. The AI workspace niche is showing 2.4x growth. 🎯";
      setMessages((prev) => [...prev, { role: 'bot', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Chat button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-electric-purple to-neon-cyan shadow-xl shadow-purple-500/30 flex items-center justify-center text-2xl ai-pulse hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span key="close" initial={{ rotate: 0 }} animate={{ rotate: 180 }}>✕</motion.span>
          ) : (
            <motion.span key="ai" initial={{ scale: 0 }} animate={{ scale: 1 }}>🤖</motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] glass rounded-2xl shadow-2xl shadow-purple-500/10 border border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-purple to-neon-cyan flex items-center justify-center text-sm">
                🤖
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">AI Copilot</div>
                <div className="text-xs text-muted-text flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Online
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-text hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="h-[400px] overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-electric-purple to-purple-600 text-white'
                        : 'bg-white/[0.05] text-muted-text border border-white/5'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/[0.05] rounded-2xl px-4 py-3 border border-white/5">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full bg-electric-purple"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick actions */}
            <div className="px-4 pb-3 flex flex-wrap gap-2 border-b border-white/5">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => handleSend(action)}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/[0.05] text-muted-text hover:bg-white/10 hover:text-white transition-all border border-white/5"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 pt-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                  placeholder="Ask anything..."
                  className="flex-1 bg-white/[0.05] rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted-text border border-white/5 focus:outline-none focus:border-electric-purple/50 transition-colors"
                />
                <button
                  onClick={() => handleSend(input)}
                  className="p-2.5 bg-gradient-to-r from-electric-purple to-purple-600 rounded-xl text-white hover:shadow-lg hover:shadow-purple-500/20 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-7 7m7-7l7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
