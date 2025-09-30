import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cleanVariants } from '../../../utils/cleanAnimations';

const VideoProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="h-full"
      variants={cleanVariants.fadeUp}
      whileHover={cleanVariants.hover}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="bg-dark-800/50 rounded-xl overflow-hidden border border-dark-700 hover:border-primary-500/50 transition-all duration-300 h-full flex flex-col group">
        
        {/* Thumbnail Section */}
        <div className="relative overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-primary-500/10 to-purple-500/10 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🎬</div>
              <p className="text-gray-500 text-sm">Video Project</p>
            </div>
          </div>
          
          {/* Simple Play Overlay */}
          <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <motion.button
              className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </motion.button>
          </div>

          {/* Simple Badges */}
          {project.featured && (
            <div className="absolute top-3 left-3 bg-primary-500 text-white px-2 py-1 rounded text-xs font-semibold">
              Featured
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex-1">
            {/* Title */}
            <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
              {project.description}
            </p>

            {/* Project Meta */}
            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
              <div className="flex items-center gap-2">
                <span>{project.duration}</span>
                <span>•</span>
                <span>{project.client}</span>
              </div>
              <span className="capitalize text-primary-400">
                {project.type}
              </span>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-dark-700 text-gray-300 rounded text-xs"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="px-2 py-1 bg-dark-700 text-gray-400 rounded text-xs">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 mt-4 border-t border-dark-700">
            <motion.a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-primary-500 text-white py-2 px-3 rounded text-center text-sm font-medium hover:bg-primary-600 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Watch Video
            </motion.a>
            <motion.button
              className="px-3 py-2 border border-dark-600 text-gray-300 rounded text-sm hover:bg-dark-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Details
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoProjectCard;