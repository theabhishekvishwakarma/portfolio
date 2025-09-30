import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/skills';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const SkillBar = ({ skill, delay }) => (
    <motion.div
      variants={itemVariants}
      className="mb-6"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-300 font-medium">{skill.name}</span>
        <span className="text-primary-500 font-semibold">{skill.level}%</span>
      </div>
      <div className="w-full bg-dark-300 rounded-full h-3 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: delay * 0.1, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 bg-dark-900/30 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Development Skills */}
            <motion.div
              variants={itemVariants}
              className="bg-dark-200/30 p-8 rounded-2xl backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="text-primary-500">💻</span>
                Development
              </h3>
              {skills.development.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index} />
              ))}
            </motion.div>

            {/* Video Editing Skills */}
            <motion.div
              variants={itemVariants}
              className="bg-dark-200/30 p-8 rounded-2xl backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="text-purple-500">🎬</span>
                Video Editing
              </h3>
              {skills.videoEditing.map((skill, index) => (
                <SkillBar 
                  key={skill.name} 
                  skill={skill} 
                  delay={index + skills.development.length} 
                />
              ))}
            </motion.div>
          </div>

          {/* Additional Skills Grid */}
          <motion.div
            variants={itemVariants}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Technologies & Tools
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...skills.development, ...skills.videoEditing].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="bg-dark-200/20 p-4 rounded-lg text-center hover:bg-dark-200/40 transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="text-2xl mb-2 group-hover:text-primary-500 transition-colors">
                    {getSkillIcon(skill.name)}
                  </div>
                  <div className="text-gray-300 font-medium">{skill.name}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Helper function to get icons for skills
const getSkillIcon = (skillName) => {
  const icons = {
    'React': '⚛️',
    'JavaScript': '🟨',
    'HTML/CSS': '🌐',
    'Tailwind CSS': '💨',
    'Node.js': '🟢',
    'MongoDB': '🍃',
    'Git': '📚',
    'Adobe Premiere Pro': '🎬',
    'DaVinci Resolve': '🎨',
    
    
    
  };
  
  return icons[skillName] || '💼';
};

export default Skills;