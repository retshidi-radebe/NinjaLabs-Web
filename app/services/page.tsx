'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ServicesPage() {
  const products = [
    {
      badge: 'BUSINESS AI',
      title: 'Executive Desktop AI',
      target: 'For law firms, accounting practices (2-10 users)',
      price: 'R285K',
      priceNote: 'Complete turnkey solution',
      features: [
        '1x RTX Pro 6000 Blackwell (96GB VRAM)',
        'GPT-OSS 120B + GPT-OSS Safeguard routing',
        'OpenWebUI with POPIA compliance module',
        'Qdrant vector DB + PostgreSQL',
        'Custom T1 ITX chassis (desk-friendly, silent)',
        'n8n automation platform included',
        '3-year warranty + 1st year support',
      ],
    },
    {
      badge: 'TEAM SERVER',
      title: 'Professional Dual-GPU',
      target: 'For mid-size firms (10-50 users)',
      price: 'R540K',
      priceNote: 'High-availability configuration',
      features: [
        '2x RTX Pro 6000 Blackwell (192GB total)',
        'GPT-OSS 120B @ FP16 with tensor parallelism',
        'Multi-user access + Active Directory integration',
        'Advanced n8n automation suite',
        'Industry compliance modules included',
        'Team collaboration features',
        'Professional Support (12x7)',
      ],
    },
    {
      badge: 'ENTERPRISE',
      title: 'Enterprise Server',
      target: 'For large firms (50+ users)',
      price: 'R1.1M',
      priceNote: 'Maximum performance & scalability',
      features: [
        '4x RTX Pro 6000 Blackwell (384GB total)',
        'Multi-model hosting + fine-tuning ready',
        'High availability + redundancy',
        'Multi-tenant support (department isolation)',
        '24/7 monitoring + Enterprise Support',
        'Custom agent development (10 included)',
        'Dedicated success manager',
      ],
    },
    {
      badge: 'CODER',
      title: 'CodeForge Pro',
      target: 'For solo developers & startups',
      price: 'R195K',
      priceNote: 'Developer workstation',
      features: [
        'GLM-4.6 at 4-bit (coding specialist)',
        '200K context window (entire codebases)',
        'VS Code + JetBrains integration',
        'Git + CI/CD integration',
        'Code embeddings for semantic search',
        'Premium wood-paneled chassis',
        '1 language pack included',
      ],
      color: 'green',
    },
    {
      badge: 'CODER TEAM',
      title: 'CodeForge Team',
      target: 'For development teams (3-10 devs)',
      price: 'R485K',
      priceNote: 'Team collaboration server',
      features: [
        '2x RTX Pro 6000 - concurrent developers',
        'GLM-4.6 FP8 with superior performance',
        'Shared code embeddings database',
        'GitHub Enterprise / GitLab integration',
        'Code review automation',
        '2 language packs + Secure Code Module',
        'Team Support (12x7)',
      ],
      color: 'green',
    },
    {
      badge: 'CODER ENTERPRISE',
      title: 'CodeForge Enterprise',
      target: 'For agencies & product companies (10-50 devs)',
      price: 'R995K',
      priceNote: 'Development hub',
      features: [
        '4x RTX Pro 6000 (50+ concurrent developers)',
        'GLM-4.6 + specialized fine-tuned models',
        'Multi-tenant (per-client isolation)',
        'Advanced code search across all repos',
        'Automated code review pipelines',
        '4 language packs + compliance modules',
        'Enterprise Support (24x7)',
      ],
      color: 'green',
    },
  ];

  const fineTuningServices = [
    {
      title: 'Legal AI Suite',
      priceRange: 'R285K - R650K',
      features: [
        'Contract Intelligence - learns your clause libraries & deal history',
        'Legal Research Specialist - trained on your opinions & strategies',
        'E-Discovery Expert - understands your classification patterns',
        'SA Law Expertise - POPIA, FICA, Companies Act',
        '8-14 week implementation',
        'Quarterly retraining included',
      ],
    },
    {
      title: 'Accounting AI Suite',
      priceRange: 'R245K - R580K',
      features: [
        'Transaction Intelligence - learns your coding patterns',
        'Tax Preparation Specialist - SARS requirements & your methodology',
        'Audit & Compliance - your testing procedures & risk frameworks',
        '60-80% reduction in processing time',
        'IFRS & Companies Act compliance',
        'Monthly tax law updates',
      ],
    },
    {
      title: 'Development AI Suite',
      priceRange: 'R380K - R2.6M',
      features: [
        'Codebase Mastery - entire codebase + architecture patterns',
        'Framework Specialists - React Native, Angular, Django, etc.',
        'Custom Agentic Coder - your personal Kilo Code fork',
        'Multi-agent system (architect, coder, reviewer, tester)',
        '30-40% productivity increase',
        'Continuous learning from your commits',
      ],
    },
  ];

  return (
    <div className="bg-black min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(192,192,192,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(192,192,192,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              Private AI <span className="text-accent">Infrastructure</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
              Premium hardware meets cutting-edge models. Desk-friendly designs for professional environments.
              Stop sending your data to foreign clouds.
            </p>
            <p className="text-accent font-semibold text-lg">
              🇿🇦 100% South African | POPIA Compliant | Your Data Never Leaves SA
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gradient-to-b from-black to-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              AI <span className="text-accent">Appliances</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Enterprise-grade AI that stays on-premise. No per-token costs, no data leaving SA, no compliance risks.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-gradient-to-br from-white/10 to-white/5 border-2 border-white/10 rounded-2xl overflow-hidden hover:border-accent/50 transition-all"
              >
                {/* Header */}
                <div className="p-6 bg-gradient-to-br from-accent/20 to-white/5 border-b-2 border-accent/30">
                  <span className={`inline-block px-3 py-1 ${product.color === 'green' ? 'bg-green-500/20 text-green-400' : 'bg-accent/20 text-accent'} rounded-full text-xs font-bold mb-3`}>
                    {product.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{product.title}</h3>
                  <p className="text-white/60 text-sm">{product.target}</p>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-accent mb-1">{product.price}</div>
                    <p className="text-white/60 text-sm">{product.priceNote}</p>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-accent text-black font-bold rounded-lg hover:bg-white transition-colors"
                    >
                      Request Quote
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fine-Tuning Services */}
      <section id="fine-tuning" className="py-24 bg-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Premium <span className="text-accent">Fine-Tuning Services</span>
            </h2>
            <p className="text-white/60 max-w-3xl mx-auto text-lg">
              Transform base models into proprietary AI that deeply understands YOUR firm's methodology,
              standards, and expertise. This is your competitive moat.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {fineTuningServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-white/10 to-white/5 border-2 border-amber-500/30 rounded-2xl p-8 hover:border-amber-500/50 transition-all"
              >
                <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-transparent rounded-full mb-6" />
                <h3 className="text-2xl font-bold text-amber-400 mb-3">{service.title}</h3>
                <p className="text-2xl font-bold text-accent mb-6">{service.priceRange}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-6 py-3 bg-amber-500/20 text-amber-400 border border-amber-500/50 font-bold rounded-lg hover:bg-amber-500 hover:text-black transition-all"
                  >
                    Learn More
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Why Fine-Tuning */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-amber-500/10 to-white/5 border border-amber-500/30 rounded-2xl p-8 text-center"
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Why Fine-Tuning is Your Competitive Advantage
            </h3>
            <p className="text-white/70 max-w-3xl mx-auto mb-8 text-lg">
              Generic AI models give everyone the same results. Fine-tuning creates proprietary AI that embodies YOUR expertise,
              methodology, and standards. It's the difference between a commodity and a strategic asset.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { stat: '50-70%', label: 'Faster task completion' },
                { stat: '90%+', label: 'Accuracy on your tasks' },
                { stat: 'Zero', label: 'Prompt engineering needed' },
              ].map((item, index) => (
                <div key={index}>
                  <div className="text-5xl font-bold text-amber-400 mb-2">{item.stat}</div>
                  <div className="text-white/60">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-b from-ninja-dark to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              How It <span className="text-accent">Works</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              White-glove setup from hardware to training
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'Understand your needs, compliance requirements, and ROI goals',
              },
              {
                step: '02',
                title: 'Hardware Setup',
                description: 'We configure and deploy your private AI infrastructure on-site',
              },
              {
                step: '03',
                title: 'Model Training',
                description: 'Fine-tune models on your data with your methodology and standards',
              },
              {
                step: '04',
                title: 'Support',
                description: 'Ongoing support, retraining, and optimization for maximum ROI',
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-accent/20 mb-4">{phase.step}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{phase.title}</h3>
                <p className="text-white/60">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Reclaim Your <span className="text-accent">AI Sovereignty</span>?
            </h2>
            <p className="text-xl text-white/60 mb-8">
              Book a consultation to see how private AI infrastructure can transform your firm.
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
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white hover:text-black transition-all text-lg"
                >
                  See Case Studies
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
