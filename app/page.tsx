'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  const stats = [
    { number: '12-18', label: 'Months Average ROI' },
    { number: '60-80%', label: 'Reduction in Task Time' },
    { number: 'Zero', label: 'Data Breaches' },
    { number: '200K', label: 'Token Context Window' },
  ];

  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(192,192,192,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(192,192,192,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />

        {/* Gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-white">
                Your AI. Your Rules.
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-accent to-white">
                Your <span className="text-accent">Sovereignty</span>
              </span>
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-xl sm:text-2xl text-white/70 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Stop sending your company's most valuable assets—code, contracts, client data—to foreign clouds.
            <span className="text-accent font-semibold"> Deploy enterprise-grade AI infrastructure that stays in South Africa, under your control, and compliant with POPIA.</span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-accent transition-colors text-lg"
              >
                Explore Solutions
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white hover:text-black transition-all text-lg"
              >
                Book Consultation
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-gradient-to-b from-black to-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              The Hidden Cost of <span className="text-accent">Cloud AI</span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Every time you use ChatGPT, Copilot, or Claude API for business tasks, you're creating risks that could cost you everything
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'IP Leakage Risk',
                description: 'Your proprietary code, legal strategies, and financial models become training data for your competitors. Once sent to cloud APIs, you\'ve lost control forever.',
                icon: '🔒',
              },
              {
                title: 'POPIA Non-Compliance',
                description: 'Sending SA personal information to US/EU servers violates POPIA data sovereignty requirements. Fines up to R10M or 10% of revenue.',
                icon: '⚖️',
              },
              {
                title: 'Runaway API Costs',
                description: 'R10/dev/month quickly becomes R50K/year for a 10-person team. Token costs for document analysis spiral. Budget predictability impossible.',
                icon: '💰',
              },
              {
                title: 'No Data Sovereignty',
                description: 'Your data crosses international borders. Subject to foreign surveillance laws (CLOUD Act, GDPR conflicts). Zero guarantee of privacy.',
                icon: '🌍',
              },
              {
                title: 'Latency & Downtime',
                description: '300-800ms latency to US servers. API outages halt your business. Throttling during peak hours. Dependent on infrastructure you don\'t control.',
                icon: '⚡',
              },
              {
                title: 'Generic Models',
                description: 'One-size-fits-all models don\'t understand your firm\'s methodology, coding standards, or terminology. Constant prompt engineering. No competitive advantage.',
                icon: '🎯',
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-accent/50 transition-all"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-white/60">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-accent text-black font-bold rounded-lg hover:bg-white transition-colors"
              >
                See Our Solutions
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AI Sovereignty Section */}
      <section className="py-24 bg-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Reclaim Your AI <span className="text-accent">Sovereignty</span>
              </h2>
              <p className="text-xl text-white/70 mb-8 leading-relaxed">
                Ninja Labs delivers enterprise-grade AI infrastructure that stays on South African soil,
                under your complete control, with performance that matches or exceeds cloud APIs—at a fraction
                of the long-term cost.
              </p>
              <ul className="space-y-4">
                {[
                  '100% Private Deployment - Code never leaves your infrastructure',
                  'POPIA Compliant by Default - Data stays in SA, full audit trails',
                  'Zero Per-Token Costs - Unlimited usage, predictable budgets',
                  'Fine-Tuned on YOUR Data - Your methodology, your standards',
                  '10-50ms Latency - Faster than any cloud API',
                  'No Vendor Lock-in - You own the hardware and models',
                  'Built for SA Law & Tax - SARS, FICA, Companies Act compliance',
                  'White-Glove Setup - We handle everything from hardware to training',
                ].map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-white/80">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              <Link href="/services">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 px-8 py-3 bg-accent text-black font-bold rounded-lg hover:bg-white transition-colors"
                >
                  See Our Solutions
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                { number: '12-18 months', label: 'Average ROI for enterprise deployments' },
                { number: '60-80%', label: 'Reduction in repetitive task time' },
                { number: 'Zero', label: 'Data breaches or compliance incidents' },
                { number: '200K Tokens', label: 'Context window - entire codebases/contracts' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-accent/50 transition-all"
                >
                  <div className="text-4xl font-bold text-accent mb-2">{stat.number}</div>
                  <div className="text-white/60">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-ninja-dark to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Stop Leaking Your <span className="text-accent">Competitive Advantage</span>
            </h2>
            <p className="text-xl text-white/60 mb-8">
              Book a consultation to see how private AI infrastructure can transform your firm
              while maintaining sovereignty over your most valuable assets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-white text-black font-bold rounded-lg hover:bg-accent transition-colors text-lg"
                >
                  Book Consultation
                </motion.button>
              </Link>
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white hover:text-black transition-all text-lg"
                >
                  Calculate ROI
                </motion.button>
              </Link>
            </div>
            <p className="mt-6 text-accent text-sm font-semibold">
              🇿🇦 Proudly South African | POPIA Compliant | Local Support
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
