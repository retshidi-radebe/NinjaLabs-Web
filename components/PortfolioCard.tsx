'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

interface PortfolioCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  technologies: string[];
  index: number;
}

export default function PortfolioCard({
  title,
  description,
  category,
  image,
  technologies,
  index,
}: PortfolioCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-accent/50 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full mb-3">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/60 mb-4 line-clamp-2">{description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-white/5 text-white/70 text-xs rounded border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Hover overlay with details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
        className="absolute inset-0 bg-black/95 backdrop-blur-sm p-6 flex flex-col justify-center pointer-events-none"
      >
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-white/80 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-lg border border-accent/30"
            >
              {tech}
            </span>
          ))}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-full py-3 bg-white text-black font-semibold rounded-lg hover:bg-accent transition-colors pointer-events-auto"
        >
          View Case Study
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
