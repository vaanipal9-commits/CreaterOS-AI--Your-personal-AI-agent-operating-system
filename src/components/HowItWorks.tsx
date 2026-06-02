import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Enter your topic',
    desc: 'Tell CreatorOS what you want to grow. Enter any niche such as Fitness, Travel, Fashion, Finance, AI, Startups, or Personal Branding.',
    icon: '🔍',
    gradient: 'from-electric-purple to-purple-600',
  },
  {
    number: '02',
    title: 'AI Deep Analysis',
    desc: 'Our AI analyzes millions of posts, identifies hidden trends, and learns your unique style to create a personalized growth strategy.',
    icon: '🧠',
    gradient: 'from-neon-cyan to-cyan-600',
  },
  {
    number: '03',
    title: 'Generate Viral Strategy',
    desc: 'Get a complete content strategy with viral hooks, trending formats, optimal posting times, and growth tactics tailored to your niche.',
    icon: '🚀',
    gradient: 'from-pink-glow to-pink-600',
  },
  {
    number: '04',
    title: 'Create and Grow',
    desc: 'Use your personalized strategy to create content that resonates, grows your audience, and turns you into the next big creator.',
    icon: '🎬',
    gradient: 'from-purple-500 to-pink-500',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs text-muted-text mb-4">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            From Zero to{' '}
            <span className="text-gradient">Viral</span> in 4 Steps
          </h2>
          <p className="text-muted-text text-lg max-w-2xl mx-auto">
            Get started in minutes. CreatorOS AI handles the heavy lifting so you can focus on creating.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative"
            >
              {/* Connection line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/10 to-transparent">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-white/20 rotate-45" />
                </div>
              )}

              <div className="glass rounded-2xl p-6 text-center card-3d hover:bg-white/[0.08] transition-all duration-300">
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>

                {/* Number */}
                <div className="text-5xl font-bold text-white/5 mb-2">{step.number}</div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-sm text-muted-text leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
