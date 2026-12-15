import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useHackerMode } from '../context/HackerContext';
import './CustomCursor.css';

import { useTranslation } from 'react-i18next';

const CustomCursor = () => {
  const { t } = useTranslation();
  const { isHackerMode } = useHackerMode();
  const [hoverType, setHoverType] = useState('');
  const [isHidden, setIsHidden] = useState(true);
  const isHiddenRef = useRef(true);
  const isHackerModeRef = useRef(isHackerMode);

  useEffect(() => {
    isHackerModeRef.current = isHackerMode;
  }, [isHackerMode]);
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 400 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (isHiddenRef.current) {
        isHiddenRef.current = false;
        setIsHidden(false);
      }
    };

    const handleMouseEnter = () => {
      isHiddenRef.current = false;
      setIsHidden(false);
    };
    const handleMouseLeave = () => {
      isHiddenRef.current = true;
      setIsHidden(true);
    };

    const handleHoverStart = (e) => {
      const target = e.target.closest('a, button, .clickable');
      if (target) {
        if (target.classList.contains('lang-toggle')) {
          setHoverType('translate');
        } else if (target.classList.contains('hero-character-trigger')) {
          setHoverType(isHackerModeRef.current ? 'deactivate_hacker' : 'hacker');
        } else if (target.getAttribute('target') === '_blank' || target.getAttribute('href')?.startsWith('http')) {
          setHoverType('open');
        } else {
          setHoverType('go');
        }
      }
    };
    const handleHoverEnd = () => setHoverType('');

    window.addEventListener('mousemove', moveMouse, { passive: true });
    window.addEventListener('mouseover', handleHoverStart, { passive: true });
    window.addEventListener('mouseout', handleHoverEnd, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseover', handleHoverStart);
      window.removeEventListener('mouseout', handleHoverEnd);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className={`custom-cursor-wrapper ${isHidden ? 'hidden' : ''}`}
      style={{
        x: cursorX,
        y: cursorY,
      }}
    >
      <AnimatePresence>
        {hoverType && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 10 }}
            className="cursor-text font-mono"
          >
            {t(`cursor.${hoverType}`)}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CustomCursor;
