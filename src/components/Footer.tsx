import { motion } from 'framer-motion';

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Dashboard', 'Integrations', 'Changelog'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API Reference', 'Blog', 'Community', 'Status'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Privacy', 'Terms'],
  },
];

const socialLinks = [
  { icon: '𝕏', href: '#', label: 'Twitter' },
  { icon: '▶', href: '#', label: 'YouTube' },
  { icon: '🔗', href: '#', label: 'LinkedIn' },
  { icon: '📱', href: '#', label: 'TikTok' },
  { icon: '💬', href: '#', label: 'Discord' },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-12 sm:pt-16 md:pt-24 pb-6 sm:pb-8 md:pb-10 overflow-hidden px-4 sm:px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 w-[400px] sm:w-[600px] h-[200px] sm:h-[300px] bg-electric-purple/5 rounded-full blur-[80px] sm:blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top section */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-2 sm:col-span-1"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-7 sm:w-9 h-7 sm:h-9 rounded-lg bg-gradient-to-br from-electric-purple to-neon-cyan flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                ⚡
              </div>
              <span className="text-base sm:text-lg font-semibold">
                <span className="text-white">Trend</span>
                <span className="text-gradient">Twin AI</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-text leading-relaxed max-w-xs">
              AI-powered platform for creators. Predict viral trends, analyze your style, battle-test content, and maximize engagement.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2 sm:gap-3 mt-4 sm:mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-white/[0.05] border border-white/5 flex items-center justify-center text-xs sm:text-sm text-muted-text hover:text-white hover:bg-white/10 hover:border-electric-purple/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((group) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-4">{group.title}</h4>
              <ul className="space-y-1.5 sm:space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs sm:text-sm text-muted-text hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6 sm:mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
          <p className="text-xs text-muted-text order-3 sm:order-1">
            © 2026 CreatorOS AI. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 order-1 sm:order-2">
            <a href="#" className="text-xs text-muted-text hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-text hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-muted-text hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
