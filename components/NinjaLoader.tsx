'use client';

import { motion } from 'framer-motion';

export default function NinjaLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative w-full max-w-md px-8">
        {/* Running track */}
        <div className="relative h-32 overflow-hidden">
          {/* Ninja character */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2"
            initial={{ x: '-100%' }}
            animate={{ x: '100vw' }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Simplified ninja silhouette */}
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-10"
            >
              {/* Ninja body */}
              <motion.g
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Head */}
                <circle cx="40" cy="20" r="12" fill="#ffffff" />
                {/* Eyes */}
                <rect x="33" y="18" width="4" height="3" fill="#000000" />
                <rect x="43" y="18" width="4" height="3" fill="#000000" />

                {/* Body */}
                <path
                  d="M 40 30 L 30 45 L 35 60 L 45 60 L 50 45 Z"
                  fill="#ffffff"
                />

                {/* Arms - sword holding */}
                <motion.path
                  d="M 35 35 L 25 30 L 20 32"
                  stroke="#ffffff"
                  strokeWidth="3"
                  fill="none"
                  animate={{
                    d: [
                      "M 35 35 L 25 30 L 20 32",
                      "M 35 35 L 28 28 L 23 30",
                      "M 35 35 L 25 30 L 20 32",
                    ],
                  }}
                  transition={{
                    duration: 0.3,
                    repeat: Infinity,
                  }}
                />

                {/* Sword */}
                <motion.path
                  d="M 20 32 L 5 25"
                  stroke="#C0C0C0"
                  strokeWidth="2"
                  animate={{
                    d: [
                      "M 20 32 L 5 25",
                      "M 23 30 L 8 23",
                      "M 20 32 L 5 25",
                    ],
                  }}
                  transition={{
                    duration: 0.3,
                    repeat: Infinity,
                  }}
                />

                {/* Second arm */}
                <path
                  d="M 45 35 L 55 40"
                  stroke="#ffffff"
                  strokeWidth="3"
                  fill="none"
                />

                {/* Legs - running */}
                <motion.path
                  d="M 35 60 L 30 75"
                  stroke="#ffffff"
                  strokeWidth="3"
                  fill="none"
                  animate={{
                    d: [
                      "M 35 60 L 30 75",
                      "M 35 60 L 40 75",
                      "M 35 60 L 30 75",
                    ],
                  }}
                  transition={{
                    duration: 0.3,
                    repeat: Infinity,
                  }}
                />
                <motion.path
                  d="M 45 60 L 50 75"
                  stroke="#ffffff"
                  strokeWidth="3"
                  fill="none"
                  animate={{
                    d: [
                      "M 45 60 L 50 75",
                      "M 45 60 L 40 75",
                      "M 45 60 L 50 75",
                    ],
                  }}
                  transition={{
                    duration: 0.3,
                    repeat: Infinity,
                  }}
                />
              </motion.g>
            </svg>
          </motion.div>

          {/* Speed lines */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 h-0.5 bg-white/30"
              style={{
                width: `${40 + i * 20}px`,
                top: `${40 + i * 8}%`,
              }}
              initial={{ x: '100%', opacity: 0 }}
              animate={{
                x: '-100%',
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.1,
                ease: 'linear',
              }}
            />
          ))}
        </div>

        {/* Loading text */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.p
            className="text-xl font-bold text-white tracking-wider"
            animate={{
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            NINJA LABS
          </motion.p>
          <motion.div className="flex justify-center mt-2 gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-accent rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
