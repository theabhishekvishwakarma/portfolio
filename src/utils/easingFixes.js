// Correct easing functions for Framer Motion
export const easing = {
  // Standard easings
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  
  // Back easings (equivalent to back.out)
  backOut: [0.34, 1.56, 0.64, 1],
  backIn: [0.36, 0, 0.66, -0.56],
  backInOut: [0.68, -0.6, 0.32, 1.6],
  
  // Elastic easings
  elasticOut: [0.64, -0.02, 0.31, 1.04],
  
  // Bounce easings
  bounceOut: [0.11, 0.82, 0.32, 1.13]
};

// Usage example:
// transition: { duration: 0.8, ease: easing.backOut }