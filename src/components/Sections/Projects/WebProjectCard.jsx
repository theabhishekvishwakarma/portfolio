import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { smoothVariants } from '../../../utils/smoothAnimations';

const WebProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const enhancedCardVariants = {
    hidden: { 
      opacity: 0,
      y: 50,
      scale: 0.95,
      rotateX: 10
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -6,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="project-card-3d h-full"
      variants={enhancedCardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="bg-dark-800/40 backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-700/30 hover:border-blue-500/30 transition-all duration-300 h-full flex flex-col shadow-xl hover:shadow-2xl hover:shadow-blue-500/10">
        
        {/* Thumbnail Section */}
        <div className="relative overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-blue-500/10 to-cyan-500/10 flex items-center justify-center relative">
            <motion.div
              className="text-center relative z-10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <motion.div
                className="text-5xl mb-3"
                animate={isHovered ? { scale: 1.1, rotate: -5 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                💻
              </motion.div>
              <p className="text-gray-400 text-sm font-medium">WEB PROJECT</p>
            </motion.div>

            {/* Action Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-dark-900/70 via-transparent to-transparent flex items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg magnetic-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </motion.a>
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white shadow-lg magnetic-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </motion.a>
            </motion.div>
          </div>

          {project.featured && (
            <motion.div
              className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
            >
              ⭐ FEATURED
            </motion.div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex-1">
            <motion.h3
              className="text-lg font-bold text-white mb-2 leading-tight line-clamp-2"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 + 0.4 }}
            >
              {project.title}
            </motion.h3>

            <motion.p
              className="text-gray-400 text-sm mb-3 leading-relaxed line-clamp-2"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 + 0.5 }}
            >
              {project.description}
            </motion.p>

            <motion.div
              className="mb-3"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 + 0.6 }}
            >
              <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                project.type === 'fullstack' 
                  ? 'bg-blue-500/20 text-blue-300'
                  : project.type === 'frontend'
                  ? 'bg-green-500/20 text-green-300'
                  : 'bg-purple-500/20 text-purple-300'
              }`}>
                {project.type}
              </span>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-1.5"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 + 0.7 }}
            >
              {project.technologies.slice(0, 5).map((tech, techIndex) => (
                <motion.span
                  key={tech}
                  className="px-2 py-1 bg-dark-600/50 text-gray-300 rounded text-xs border border-gray-600/50"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    delay: index * 0.1 + 0.8 + techIndex * 0.1,
                    type: "spring" 
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: 'rgba(59, 130, 246, 0.5)'
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="flex gap-2 pt-3 border-t border-gray-700/30"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: index * 0.1 + 0.9 }}
          >
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-2 px-3 rounded-lg text-center font-semibold text-sm magnetic-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Live Demo
            </motion.a>
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border border-gray-600 text-gray-300 py-2 px-3 rounded-lg text-center text-sm hover:bg-gray-700/30 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Code
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default WebProjectCard;