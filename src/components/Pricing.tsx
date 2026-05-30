import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    desc: 'Perfect for solo creators getting started.',
    features: ['1 Creator Profile', 'Trend Discovery', 'Basic Analytics', 'Content Studio', '5 AI Generations/day'],
    cta: 'Start Free Trial',
    featured: false,
    gradient: 'from-white/5 to-white/[0.02]',
    border: 'border-white/5',
  },
  {
    name: 'Pro',
    price: '$79',
    period: '/month',
    desc: 'For serious creators ready to scale.',
    features: ['Up to 3 Creator Profiles', 'Advanced Trend Radar', 'Full Analytics Suite', 'Digital Twin AI', 'Unlimited AI Generations', 'Brand Match AI', 'Virality Predictor', 'Priority Support'],
    cta: 'Start Free Trial',
    featured: true,
    gradient: 'from-electric-purple/10 to-neon-cyan/10',
    border: 'border-electric-purple/30',
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    desc: 'For teams and agencies managing multiple brands.',
    features: ['Unlimited Profiles', 'White-label Analytics', 'API Access', 'Custom AI Training', 'Team Collaboration', 'Dedicated Account Manager', 'Custom Integrations', 'SLA Guarantee'],
    cta: 'Contact Sales',
    featured: false,
    gradient: 'from-white/5 to-white/[0.02]',
    border: 'border-white/5',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-muted-text mb-3 sm:mb-4">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent{' '}
            <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-muted-text text-sm sm:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Start for free. Upgrade when you need more power.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                plan.featured
                  ? `bg-gradient-to-b ${plan.gradient} ${plan.border} shadow-xl shadow-purple-500/10 md:scale-105`
                  : `bg-gradient-to-b ${plan.gradient} ${plan.border}`
              }`}
              style={{
                background: plan.featured
                  ? 'linear-gradient(180deg, rgba(124,58,237,0.08) 0%, rgba(6,182,212,0.05) 100%)'
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${plan.featured ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.05)'}`,
              }}
            >
              {plan.featured && (
                <div className="absolute -top-2 sm:-top-3 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-full bg-gradient-to-r from-electric-purple to-neon-cyan text-xs font-medium text-white shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-xs sm:text-sm text-muted-text mb-3 sm:mb-4 px-2 sm:px-0">{plan.desc}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl sm:text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-xs sm:text-sm text-muted-text">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm">
                    <svg className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0 text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-muted-text">{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`block text-center py-3 rounded-xl font-medium transition-all duration-300 ${
                  plan.featured
                    ? 'bg-gradient-to-r from-electric-purple to-purple-600 text-white shiny-btn hover:shadow-xl hover:shadow-purple-500/25'
                    : 'bg-white/[0.05] text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
