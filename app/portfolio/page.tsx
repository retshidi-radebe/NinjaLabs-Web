'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import PortfolioCard from '@/components/PortfolioCard';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Web Development', 'Mobile Apps', 'AI/ML', 'Cloud Solutions'];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A modern, scalable e-commerce solution with real-time inventory management and advanced analytics.',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&auto=format&fit=crop',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    },
    {
      title: 'AI-Powered Analytics Dashboard',
      description: 'Intelligent dashboard leveraging machine learning for predictive business insights and data visualization.',
      category: 'AI/ML',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
      technologies: ['Python', 'TensorFlow', 'React', 'FastAPI'],
    },
    {
      title: 'Mobile Banking App',
      description: 'Secure, user-friendly mobile banking application with biometric authentication and real-time transactions.',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
    },
    {
      title: 'Cloud Infrastructure Migration',
      description: 'Complete enterprise migration from on-premise to AWS with 99.99% uptime and 40% cost reduction.',
      category: 'Cloud Solutions',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop',
      technologies: ['AWS', 'Kubernetes', 'Terraform', 'Docker'],
    },
    {
      title: 'Healthcare Management System',
      description: 'Comprehensive healthcare platform with patient records, appointment scheduling, and telemedicine features.',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'WebRTC'],
    },
    {
      title: 'Computer Vision for Retail',
      description: 'AI-powered visual recognition system for automated inventory management and customer analytics.',
      category: 'AI/ML',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop',
      technologies: ['PyTorch', 'OpenCV', 'Flask', 'Redis'],
    },
    {
      title: 'Fitness Tracking App',
      description: 'Cross-platform fitness app with workout tracking, nutrition planning, and social features.',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop',
      technologies: ['Flutter', 'Firebase', 'GraphQL', 'Node.js'],
    },
    {
      title: 'Serverless API Platform',
      description: 'Highly scalable serverless API infrastructure handling millions of requests with minimal latency.',
      category: 'Cloud Solutions',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop',
      technologies: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudFormation'],
    },
    {
      title: 'Real Estate Marketplace',
      description: 'Feature-rich property listing platform with virtual tours, mortgage calculators, and AI recommendations.',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop',
      technologies: ['React', 'Node.js', 'MongoDB', 'Mapbox'],
    },
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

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
              Our <span className="text-accent">Portfolio</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
              Showcasing our best work across web development, mobile apps, AI/ML, and cloud solutions.
              Each project represents our commitment to excellence and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gradient-to-b from-black to-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeFilter === category
                    ? 'bg-accent text-black'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <PortfolioCard
                key={`${project.title}-${activeFilter}`}
                {...project}
                index={index}
              />
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-2xl text-white/60">No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-b from-ninja-dark to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '100+', label: 'Projects Delivered', icon: '🚀' },
              { number: '50+', label: 'Happy Clients', icon: '😊' },
              { number: '15+', label: 'Countries Served', icon: '🌍' },
              { number: '99%', label: 'Success Rate', icon: '⭐' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-accent/50 transition-all"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-5xl font-bold text-accent mb-2">{stat.number}</div>
                <div className="text-white/60">{stat.label}</div>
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
              Want to Be Our Next <span className="text-accent">Success Story</span>?
            </h2>
            <p className="text-xl text-white/60 mb-8">
              Let's collaborate to create something extraordinary that drives results.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-white text-black font-bold rounded-lg hover:bg-accent transition-colors text-lg"
            >
              Start Your Project
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
