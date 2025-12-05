'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  const values = [
    {
      icon: '⚡',
      title: 'Speed',
      description: 'Rapid development and deployment without compromising quality',
    },
    {
      icon: '🎯',
      title: 'Precision',
      description: 'Attention to detail in every line of code and design element',
    },
    {
      icon: '🥷',
      title: 'Stealth',
      description: 'Seamless solutions that work flawlessly behind the scenes',
    },
    {
      icon: '⭐',
      title: 'Excellence',
      description: 'Unwavering commitment to delivering outstanding results',
    },
  ];

  const technologies = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Python', 'Django', 'FastAPI', 'GraphQL', 'REST APIs'],
    },
    {
      category: 'AI/ML',
      items: ['TensorFlow', 'PyTorch', 'OpenAI', 'LangChain', 'Hugging Face', 'Computer Vision'],
    },
    {
      category: 'Cloud & DevOps',
      items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'DynamoDB', 'MySQL', 'Prisma'],
    },
    {
      category: 'Mobile',
      items: ['React Native', 'Flutter', 'iOS', 'Android', 'Progressive Web Apps'],
    },
  ];

  const milestones = [
    { year: '2014', event: 'Founded Ninja Labs', description: 'Started with a vision to revolutionize software development' },
    { year: '2016', event: 'Reached 25+ Clients', description: 'Expanded across multiple industries and sectors' },
    { year: '2018', event: 'AI Division Launch', description: 'Entered the AI and machine learning space' },
    { year: '2020', event: 'Cloud Excellence', description: 'Achieved AWS and Azure partner status' },
    { year: '2022', event: '100+ Projects', description: 'Delivered over 100 successful projects worldwide' },
    { year: '2024', event: 'Global Expansion', description: 'Serving clients across 15+ countries' },
  ];

  return (
    <div className="bg-black min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(192,192,192,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(192,192,192,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              About <span className="text-accent">Ninja Labs</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We are elite software developers, AI specialists, and digital transformation experts
              committed to delivering cutting-edge solutions with ninja precision.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-xl text-white/80 leading-relaxed mb-6">
              At Ninja Labs, we believe in the power of technology to transform businesses and lives.
              Our mission is to deliver cutting-edge software solutions that combine speed, precision,
              and excellence—the hallmarks of a true ninja.
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
              We don't just build software; we craft experiences, solve complex problems, and empower
              businesses to thrive in the digital age. Every project is an opportunity to push boundaries
              and exceed expectations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-black to-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-accent">Values</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:border-accent/50 transition-all"
              >
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-white/60">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="py-24 bg-ninja-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Technology <span className="text-accent">Expertise</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Mastering the latest technologies to deliver cutting-edge solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-6 hover:border-accent/50 transition-all"
              >
                <h3 className="text-2xl font-bold text-accent mb-4">{tech.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-white/5 text-white/80 text-sm rounded-lg border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gradient-to-b from-ninja-dark to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-accent">Journey</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Key milestones in our evolution
            </p>
          </motion.div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-bold mb-3">
                    {milestone.year}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{milestone.event}</h3>
                  <p className="text-white/60">{milestone.description}</p>
                </div>
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-8 h-8 bg-white rounded-full" />
                </div>
                <div className="flex-1" />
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
              Ready to Work with <span className="text-accent">Elite Developers</span>?
            </h2>
            <p className="text-xl text-white/60 mb-8">
              Join our growing list of satisfied clients and experience the Ninja Labs difference.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-white text-black font-bold rounded-lg hover:bg-accent transition-colors text-lg"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
