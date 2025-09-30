import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', mouseMove);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      backgroundColor: '#0ea5e9',
      mixBlendMode: 'difference'
    },
    text: {
      height: 80,
      width: 80,
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      backgroundColor: '#ffffff',
      mixBlendMode: 'difference'
    },
    button: {
      height: 40,
      width: 40,
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      backgroundColor: '#8b5cf6',
      mixBlendMode: 'normal'
    }
  };

  const textEnter = () => setCursorVariant('text');
  const textLeave = () => setCursorVariant('default');
  const buttonEnter = () => setCursorVariant('button');
  const buttonLeave = () => setCursorVariant('default');

  useEffect(() => {
    // Add event listeners to all interactive elements
    const texts = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a');
    const buttons = document.querySelectorAll('button, .btn, [role="button"]');
    
    texts.forEach(text => {
      text.addEventListener('mouseenter', textEnter);
      text.addEventListener('mouseleave', textLeave);
    });

    buttons.forEach(button => {
      button.addEventListener('mouseenter', buttonEnter);
      button.addEventListener('mouseleave', buttonLeave);
    });

    return () => {
      texts.forEach(text => {
        text.removeEventListener('mouseenter', textEnter);
        text.removeEventListener('mouseleave', textLeave);
      });
      buttons.forEach(button => {
        button.removeEventListener('mouseenter', buttonEnter);
        button.removeEventListener('mouseleave', buttonLeave);
      });
    };
  }, []);

  return (
    <motion.div
      className="cursor fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-50"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: "tween", ease: [0.68, -0.55, 0.27, 1.55]
 }}
    />
  );
};

export default CustomCursor;