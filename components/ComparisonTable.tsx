'use client';

import { motion } from 'framer-motion';

export default function ComparisonTable() {
  const comparisons = [
    {
      feature: 'Data Sovereignty',
      cloudAI: '❌ Data sent to US/EU servers',
      privateAI: '✅ 100% on SA soil',
    },
    {
      feature: 'POPIA Compliance',
      cloudAI: '⚠️ Difficult to guarantee',
      privateAI: '✅ Compliant by default',
    },
    {
      feature: 'Cost Model',
      cloudAI: '💸 Per-token, unpredictable',
      privateAI: '💰 Fixed investment, unlimited use',
    },
    {
      feature: 'Latency',
      cloudAI: '🐌 300-800ms to US servers',
      privateAI: '⚡ 10-50ms local',
    },
    {
      feature: 'IP Protection',
      cloudAI: '❌ Training data for competitors',
      privateAI: '🔒 Your data stays private',
    },
    {
      feature: 'Customization',
      cloudAI: '⚪ Generic, one-size-fits-all',
      privateAI: '🎯 Fine-tuned to YOUR methodology',
    },
    {
      feature: 'Downtime Risk',
      cloudAI: '⚠️ Dependent on cloud provider',
      privateAI: '✅ You control uptime',
    },
    {
      feature: '12-Month Cost (10 users)',
      cloudAI: '~R600K+ in API fees',
      privateAI: 'R285K-540K one-time',
    },
    {
      feature: 'ROI Timeline',
      cloudAI: 'Never (recurring costs)',
      privateAI: '12-18 months',
    },
    {
      feature: 'Control',
      cloudAI: '❌ Vendor lock-in',
      privateAI: '✅ You own everything',
    },
  ];

  return (
    <div className="overflow-x-auto">
      <motion.table
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full border-collapse"
      >
        <thead>
          <tr className="border-b-2 border-accent/30">
            <th className="px-6 py-4 text-left text-white font-bold text-lg">Feature</th>
            <th className="px-6 py-4 text-center text-white/60 font-bold text-lg">
              Cloud AI
              <div className="text-sm font-normal text-white/40 mt-1">
                (ChatGPT, Claude, etc.)
              </div>
            </th>
            <th className="px-6 py-4 text-center text-accent font-bold text-lg">
              Ninja Labs Private AI
              <div className="text-sm font-normal text-accent/70 mt-1">
                (On-Premise)
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisons.map((item, index) => (
            <motion.tr
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border-b border-white/10 hover:bg-white/5 transition-colors"
            >
              <td className="px-6 py-4 text-white font-medium">{item.feature}</td>
              <td className="px-6 py-4 text-center text-white/60">{item.cloudAI}</td>
              <td className="px-6 py-4 text-center text-accent font-semibold">{item.privateAI}</td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>
    </div>
  );
}
