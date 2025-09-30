import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { videoProjects, webProjects } from '../../../data/projects';
import VideoProjectCard from './VideoProjectCard';
import WebProjectCard from './WebProjectCard';
import { cleanVariants, smoothScroll } from '../../../utils/cleanAnimations';

const ProjectGrid = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const filters = [
    { key: 'all', label: 'All Projects', count: videoProjects.length + webProjects.length },
    { key: 'video', label: 'Video Editing', count: videoProjects.length },
    { key: 'web', label: 'Web Development', count: webProjects.length }
  ];

  const filteredProjects = {
    all: [...videoProjects, ...webProjects],
    video: videoProjects,
    web: webProjects
  };

  return (
    <section 
      id="projects" 
      ref={ref}
      className="py-20 bg-dark-900/50"
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={cleanVariants.container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Simple Section Header */}
          <motion.div
            variants={cleanVariants.fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              My <span className="text-primary-500">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-primary-500 mx-auto mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A collection of my work in web development and video editing
            </p>
          </motion.div>

          {/* Clean Filter Buttons */}
          <motion.div
            variants={cleanVariants.container}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {filters.map((filter, index) => (
              <motion.button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeFilter === filter.key
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-dark-800 text-gray-300 hover:bg-dark-700'
                }`}
                variants={cleanVariants.filter}
                whileHover={cleanVariants.hover}
                whileTap={cleanVariants.tap}
              >
                {filter.label} ({filter.count})
              </motion.button>
            ))}
          </motion.div>

          {/* Clean Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]"
          >
            <AnimatePresence mode="wait">
              {filteredProjects[activeFilter].map((project, index) => (
                <motion.div
                  key={`${project.id}-${activeFilter}`}
                  layout
                  variants={cleanVariants.fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                >
                  {project.category === 'video' ? (
                    <VideoProjectCard project={project} index={index} />
                  ) : (
                    <WebProjectCard project={project} index={index} />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Simple Empty State */}
            <AnimatePresence>
              {filteredProjects[activeFilter].length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full text-center py-12"
                >
                  <div className="text-4xl mb-4">📁</div>
                  <h3 className="text-xl font-semibold text-gray-300 mb-2">
                    No projects found
                  </h3>
                  <p className="text-gray-400">
                    Check back soon for new projects in this category
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Simple CTA */}
          <motion.div
            variants={cleanVariants.fadeUp}
            className="text-center mt-12"
          >
            <motion.button
              onClick={() => smoothScroll('contact')}
              className="px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start a Project
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectGrid;