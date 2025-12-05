'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (email && email.includes('@')) {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-accent/10 to-white/5 border border-accent/20 rounded-xl p-6">
      <h3 className="text-xl font-bold text-white mb-2">Stay Updated</h3>
      <p className="text-white/60 text-sm mb-4">
        Get the latest on AI sovereignty, POPIA compliance, and private AI solutions.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
            disabled={status === 'loading'}
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={status === 'loading'}
            className="px-6 py-2 bg-accent text-black font-semibold rounded-lg hover:bg-white transition-colors disabled:opacity-50"
          >
            {status === 'loading' ? 'Sending...' : 'Subscribe'}
          </motion.button>
        </div>

        {status === 'success' && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-green-400 text-sm"
          >
            ✓ Successfully subscribed!
          </motion.p>
        )}

        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-400 text-sm"
          >
            ✗ Please enter a valid email address
          </motion.p>
        )}
      </form>

      <p className="text-white/40 text-xs mt-3">
        No spam. Unsubscribe anytime. 🇿🇦 Proudly South African.
      </p>
    </div>
  );
}
