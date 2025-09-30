import { gsap } from 'gsap';

// Smooth animation presets
export const smoothVariants = {
  // Container variants
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  },

  // Card entrance variants
  card: {
    hidden: { 
      opacity: 0,
      y: 60,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] // Smooth ease-out
      }
    },
    exit: {
      opacity: 0,
      y: -40,
      scale: 0.9,
      transition: {
        duration: 0.5,
        ease: [0.55, 0.085, 0.68, 0.53] // Smooth ease-in
      }
    }
  },

  // Filter button variants
  filter: {
    hidden: { 
      scale: 0.8, 
      opacity: 0 
    },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  },

  // Hover effects
  hover: {
    scale: 1.02,
    y: -8,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },

  // Tap effects
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.2,
      ease: [0.55, 0.085, 0.68, 0.53]
    }
  }
};

// Smooth scroll function
export const smoothScrollTo = (elementId, offset = 80) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// Debounce function for smooth performance
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};