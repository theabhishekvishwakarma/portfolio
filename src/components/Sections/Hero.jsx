import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const nameRef = useRef(null);
  const cursorRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    // Master timeline for coordinated animations
    const masterTL = gsap.timeline();

    // Background elements animation
    gsap.to('.gradient-orb', {
      duration: 8,
      scale: 1.2,
      rotation: 360,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5
    });

    // Name animation with split text effect
    masterTL
      .fromTo(nameRef.current, 
        { 
          opacity: 0, 
          y: 100,
          scale: 0.8
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power4.out"
        }
      )
      .fromTo(titleRef.current, 
        { 
          opacity: 0, 
          y: 50,
          rotationX: 90 
        },
        { 
          opacity: 1, 
          y: 0,
          rotationX: 0,
          duration: 1.2,
          ease: "back.out(1.7)"
        },
        "-=0.5"
      )
      .fromTo('.hero-subtitle', 
        { 
          opacity: 0, 
          y: 30 
        },
        { 
          opacity: 1, 
          y: 0,
          duration: 1,
          ease: "power2.out"
        },
        "-=0.3"
      )
      .fromTo('.hero-description', 
        { 
          opacity: 0, 
          y: 20 
        },
        { 
          opacity: 1, 
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        },
        "-=0.2"
      )
      .fromTo('.cta-buttons', 
        { 
          opacity: 0, 
          y: 40,
          scale: 0.9 
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)"
        },
        "-=0.2"
      );

    // Cursor blink animation
    gsap.to(cursorRef.current, {
      opacity: 0,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut"
    });

    // Floating animation for elements
    gsap.to('.float-element', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.2
    });

    // Particle animation
    createParticles();

    // Magnetic button effect
    initMagneticButtons();
  }, []);

  const createParticles = () => {
    const particlesContainer = particlesRef.current;
    if (!particlesContainer) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full bg-gradient-to-r from-primary-500/30 to-purple-500/30';
      particle.style.width = `${Math.random() * 4 + 2}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      
      particlesContainer.appendChild(particle);

      // Animate particle
      gsap.to(particle, {
        x: () => gsap.utils.random(-100, 100),
        y: () => gsap.utils.random(-100, 100),
        rotation: 360,
        duration: gsap.utils.random(10, 20),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
    }
  };

  const initMagneticButtons = () => {
    const buttons = document.querySelectorAll('.magnetic-btn');
    
    buttons.forEach(button => {
      button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(button, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.8,
          ease: "power2.out"
        });
      });

      button.addEventListener('mouseleave', () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.5)"
        });
      });
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="gradient-orb absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary-500/10 to-purple-600/10 rounded-full blur-3xl float-element"></div>
        <div className="gradient-orb absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-500/10 to-cyan-500/10 rounded-full blur-3xl float-element"></div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14, 165, 233, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14, 165, 233, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Particles Container */}
        <div ref={particlesRef} className="absolute inset-0 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-20">
        <div className="max-w-6xl mx-auto">
          {/* Profile Avatar with Holographic Effect */}
          <motion.div
            className="relative mx-auto mb-16 w-32 h-32 md:w-40 md:h-40"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: 0.2
            }}
          >
            {/* Holographic Ring */}
            <div className="absolute inset-0 rounded-full border-4 border-transparent bg-gradient-to-r from-primary-500 via-purple-500 to-cyan-500 animate-spin-slow opacity-70">
              
            </div>
            
            {/* Main Avatar */}
            <div className="relative w-full h-full bg-gradient-to-br from-dark-700 to-dark-900 rounded-full border-4 border-primary-500/30 overflow-hidden backdrop-blur-sm">
              <div className="w-full h-full bg-gradient-to-br from-primary-600/20 to-purple-600/20 flex items-center justify-center">
                <span className="text-2xl md:text-3xl text-white font-bold">AV</span>
              </div>
            </div>

            {/* Floating Elements Around Avatar */}
            <motion.div
              className="absolute -top-2 -right-2 w-6 h-6 bg-primary-500 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-2 -left-2 w-4 h-4 bg-purple-500 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />
          </motion.div>

          {/* Main Content */}
          <div className="relative">
            {/* Name with Gradient Text */}
            <motion.h1
              ref={nameRef}
              className="text-5xl md:text-8xl lg:text-9xl font-black mb-4 md:mb-6"
              style={{
                background: 'linear-gradient(45deg, #0ea5e9, #8b5cf6, #ec4899, #f59e0b)',
                backgroundSize: '400% 400%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradientShift 8s ease infinite'
              }}
            >
              ABHISHEK
            </motion.h1>

            {/* Title with 3D Effect */}
            <motion.h2
              ref={titleRef}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8"
              style={{
                textShadow: '0 4px 8px rgba(0, 0, 0, 0.3), 0 6px 20px rgba(14, 165, 233, 0.2)'
              }}
            >
              VISHWAKARMA
            </motion.h2>

            {/* Animated Subtitle */}
            <motion.div
              className="hero-subtitle mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <h3 className="text-xl md:text-2xl text-gray-300 font-semibold mb-4">
                Full-Stack Developer <span className="text-primary-400">•</span> Video Editor <span className="text-purple-400">•</span> Creative Technologist
                <span ref={cursorRef} className="ml-1 w-0.5 h-6 bg-primary-500 inline-block align-middle"></span>
              </h3>
            </motion.div>

            {/* Description */}
            <motion.p
              className="hero-description text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed"
            >
              Crafting <span className="text-primary-400 font-semibold">immersive digital experiences</span> and 
              telling <span className="text-purple-400 font-semibold">compelling visual stories</span> that bridge 
              the gap between innovation and emotion.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="cta-buttons flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center"
            >
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="magnetic-btn group relative px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-2xl font-bold text-lg md:text-xl overflow-hidden shadow-2xl shadow-primary-500/25"
                whileHover={{ 
                  scale: 1.05,
                  background: "linear-gradient(45deg, #0ea5e9, #8b5cf6, #ec4899)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  Explore My Work
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    🚀
                  </motion.span>
                </span>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </motion.button>

              <motion.button
                onClick={() => scrollToSection('contact')}
                className="magnetic-btn px-8 md:px-12 py-4 md:py-5 border-2 border-primary-500/50 text-primary-400 rounded-2xl font-bold text-lg md:text-xl hover:bg-primary-500/10 hover:border-primary-500 transition-all duration-300 backdrop-blur-sm group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center gap-3">
                  Start Conversation
                  <motion.span
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    💫
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              className="mt-12 md:mt-16 bg-dark-800/50 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-gray-700/30 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
                {[
                  { number: '50+', label: 'Projects', emoji: '🚀' },
                  { number: '3+', label: 'Years Exp', emoji: '💼' },
                  { number: '25+', label: 'Clients', emoji: '😊' },
                  { number: '100%', label: 'Satisfaction', emoji: '⭐' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.8 + index * 0.1 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold text-primary-500 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm flex items-center justify-center gap-1">
                      <span>{stat.emoji}</span>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            <motion.div
              className="flex flex-col items-center gap-2 text-gray-500 hover:text-primary-500 cursor-pointer group"
              onClick={() => scrollToSection('about')}
              whileHover={{ y: 5 }}
            >
              <span className="text-sm font-semibold group-hover:scale-110 transition-transform">
                Discover More
              </span>
              <motion.div
                className="w-6 h-10 border-2 border-current rounded-full flex justify-center"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  className="w-1 h-3 bg-current rounded-full mt-2"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Audio Visualizer Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-30">
        <motion.div
          className="h-full bg-primary-400"
          animate={{
            scaleX: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  );
};

export default Hero;