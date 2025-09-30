import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../../data/personal';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.3, triggerOnce: true });

  const timelineData = [
    {
      year: "2022",
      title: "Started Coding Journey",
      description: "Began learning web development and discovered passion for creating digital experiences",
      emoji: "💻",
      type: "education"
    },
    {
      year: "2023",
      title: "First Professional Projects",
      description: "Built real-world applications and started freelance video editing",
      emoji: "🚀",
      type: "professional"
    },
    {
      year: "2025",
      title: "Gramfo Platform Devlopment",
      description: "Created social-impact platform showcasing inspiring stories",
      emoji: "🌟",
      type: "achievement"
    },
    
  ];

  const stats = [
    { number: "50+", label: "Projects Completed", emoji: "🚀" },
    { number: "2+", label: "Years Experience", emoji: "💼" },
    { number: "15+", label: "Happy Clients", emoji: "😊" },
    { number: "100%", label: "Satisfaction Rate", emoji: "⭐" }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-32 bg-gradient-to-br from-dark-900 via-purple-900/20 to-dark-900 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-5xl md:text-7xl font-black mb-6 cinematic-gradient"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
            >
              THE STORY
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto mb-8 relative overflow-hidden"
              initial={{ width: 0 }}
              animate={isInView ? { width: 200 } : {}}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                animate={{ x: [-200, 200] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </motion.div>
            <motion.p
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              From <span className="text-primary-400 font-semibold">code to camera</span>, 
              I create experiences that inspire and transform
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual Section */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1 }}
            >
              {/* Main Profile Visual */}
              <div className="relative">
                <motion.div
                  className="w-full h-96 bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-cyan-500/20 rounded-3xl backdrop-blur-lg border border-white/10 flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      background: [
                        'linear-gradient(45deg, #0ea5e9, #8b5cf6)',
                        'linear-gradient(45deg, #8b5cf6, #ec4899)',
                        'linear-gradient(45deg, #ec4899, #0ea5e9)',
                      ],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                    }}
                    style={{ opacity: 0.1 }}
                  />
                  
                  <div className="text-center relative z-10">
                    <motion.div
                      className="text-8xl mb-6"
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      🎭
                    </motion.div>
                    <p className="text-gray-400 text-lg">Creative Visionary</p>
                  </div>
                </motion.div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-6 -left-6 w-24 h-24 bg-primary-500/30 rounded-full blur-xl"
                  animate={{ 
                    y: [0, -20, 0],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="absolute -bottom-8 -right-8 w-32 h-32 bg-purple-500/30 rounded-full blur-xl"
                  animate={{ 
                    y: [0, 20, 0],
                    scale: [1.2, 1, 1.2]
                  }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                />
              </div>

              {/* Stats Grid */}
              <motion.div
                className="grid grid-cols-2 gap-6 mt-8"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="bg-dark-800/40 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/5 hover:border-primary-500/30 transition-all duration-300"
                    whileHover={{ 
                      scale: 1.05,
                      y: -5
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="text-3xl font-bold text-primary-500 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm flex items-center justify-center gap-2">
                      <span>{stat.emoji}</span>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Content Section */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <motion.h3
                className="text-4xl md:text-5xl font-bold text-white mb-6"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Hi, I'm <span className="cinematic-gradient">Abhishek</span>
              </motion.h3>

              <motion.p
                className="text-lg text-gray-300 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                A passionate <span className="text-primary-400 font-semibold">Full-Stack Developer</span> and 
                <span className="text-purple-400 font-semibold"> Video Editor</span> from Mumbai, 
                dedicated to crafting extraordinary digital experiences that blend technical excellence 
                with creative storytelling.
              </motion.p>

              <motion.p
                className="text-lg text-gray-300 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                From building revolutionary platforms like <span className="text-cyan-400 font-semibold">Gramfo</span> 
                &nbsp; to creating compelling video content for real estate and finance, I bridge the gap between 
                innovation and emotion, technology and art.
              </motion.p>

              {/* Timeline */}
              <motion.div
                className="space-y-6 mt-12"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.1, duration: 0.8 }}
              >
                <h4 className="text-2xl font-bold text-white mb-6">My Journey</h4>
                {timelineData.map((item, index) => (
                  <motion.div
                    key={item.year}
                    className="flex gap-4 items-start group cursor-pointer"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 1.3 + index * 0.2, duration: 0.6 }}
                    whileHover={{ x: 10 }}
                  >
                    <motion.div
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {item.year}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{item.emoji}</span>
                        <h5 className="text-lg font-semibold text-white">{item.title}</h5>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Button */}
              <motion.div
                className="pt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.8, duration: 0.8 }}
              >
                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-2xl font-semibold magnetic-btn glow-element"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Let's Create Magic</span>
                  <motion.span
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    ✨
                  </motion.span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;