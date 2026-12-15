import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence
} from 'framer-motion';
import { useHackerMode } from '../context/HackerContext';
import { supportsViewTimeline } from '../utils/scrollSupport';
import lorenzoImg from '../images/lorenzo.png';
import lorenzoHackImg from '../images/lorenzo_hack.png';
import './Hero.css';

const hasNativeScrollTimeline = supportsViewTimeline();

const HeroScrollFallback = ({ targetRef, children }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
    layoutEffect: false
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001
  });

  const metaOpacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
  const metaTopY = useTransform(smoothProgress, [0, 0.25], [0, -28]);
  const metaScrollY = useTransform(smoothProgress, [0, 0.22], [0, 32]);

  const lorenzoX = useTransform(smoothProgress, [0, 0.8], ['0vw', '-24vw']);
  const lorenzoY = useTransform(smoothProgress, [0, 0.8], ['0vh', '-5vh']);
  const lorenzoScale = useTransform(smoothProgress, [0, 0.8], [1, 0.94]);
  const lorenzoOpacity = useTransform(smoothProgress, [0, 0.52, 0.8], [1, 0.45, 0]);

  const frasconiX = useTransform(smoothProgress, [0, 0.85], ['0vw', '24vw']);
  const frasconiY = useTransform(smoothProgress, [0, 0.85], ['0vh', '4vh']);
  const frasconiScale = useTransform(smoothProgress, [0, 0.85], [1, 0.94]);
  const frasconiOpacity = useTransform(smoothProgress, [0, 0.58, 0.85], [1, 0.45, 0]);

  const charX = useTransform(smoothProgress, [0, 0.75], ['0vw', '4vw']);
  const charY = useTransform(smoothProgress, [0, 0.75], ['0vh', '-22vh']);
  const charScale = useTransform(smoothProgress, [0, 0.75], [1, 1.06]);
  const charRotate = useTransform(smoothProgress, [0, 0.75], [0, -5]);
  const charOpacity = useTransform(smoothProgress, [0, 0.45, 0.75], [1, 0.6, 0]);

  const bioX = useTransform(smoothProgress, [0, 0.58], ['0vw', '-2.5vw']);
  const bioY = useTransform(smoothProgress, [0, 0.58], ['0vh', '-7vh']);
  const bioScale = useTransform(smoothProgress, [0, 0.58], [1, 1.05]);
  const bioOpacity = useTransform(smoothProgress, [0, 0.58], [1, 0]);

  const badgesX = useTransform(smoothProgress, [0, 0.62], ['0vw', '2.5vw']);
  const badgesY = useTransform(smoothProgress, [0, 0.62], ['0vh', '-10vh']);
  const badgesScale = useTransform(smoothProgress, [0, 0.62], [1, 1.05]);
  const badgesOpacity = useTransform(smoothProgress, [0, 0.62], [1, 0]);

  if (prefersReducedMotion) {
    return children({});
  }

  return children({
    metaTop: { opacity: metaOpacity, y: metaTopY },
    metaScroll: { opacity: metaOpacity, y: metaScrollY },
    lorenzo: { x: lorenzoX, y: lorenzoY, scale: lorenzoScale, opacity: lorenzoOpacity },
    frasconi: { x: frasconiX, y: frasconiY, scale: frasconiScale, opacity: frasconiOpacity },
    character: { x: charX, y: charY, scale: charScale, rotate: charRotate, opacity: charOpacity },
    bio: { x: bioX, y: bioY, scale: bioScale, opacity: bioOpacity },
    badges: { x: badgesX, y: badgesY, scale: badgesScale, opacity: badgesOpacity }
  });
};

const Hero = () => {
  const { t } = useTranslation();
  const { isHackerMode, setIsHackerMode, toLeet } = useHackerMode();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);

  const [isPressing, setIsPressing] = useState(false);
  const [pressProgress, setPressProgress] = useState(0);
  const pressTimer = useRef(null);
  const progressInterval = useRef(null);

  const handlePressStart = () => {
    setIsPressing(true);
    setPressProgress(0);

    const startTime = Date.now();
    progressInterval.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / 2000) * 100, 100);
      setPressProgress(progress);
    }, 30);

    pressTimer.current = setTimeout(() => {
      setIsHackerMode(!isHackerMode);
      setIsPressing(false);
      setPressProgress(0);
      clearInterval(progressInterval.current);
    }, 2000);
  };

  const handlePressEnd = () => {
    clearTimeout(pressTimer.current);
    clearInterval(progressInterval.current);
    setIsPressing(false);
    setPressProgress(0);
  };

  const renderSubtitle = () => {
    return t('hero.subtitle');
  };

  const renderHeroContent = (scrollStyles) => (
    <>
      <motion.div
        className="hero-top-left font-mono"
        style={scrollStyles.metaTop}
      >
        IT SECURITY ENGINEER &amp; CORPORATE AI LEAD
      </motion.div>

      <motion.a
        href="#about"
        className="hero-scroll-indicator font-mono clickable"
        style={scrollStyles.metaScroll}
      >
        <span>SCROLL</span>
        <div className="scroll-line"></div>
      </motion.a>

      <div className="content-container">
        <div className="hero-main">
          <motion.h1
            className="hero-display-name"
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="lorenzo-wrapper"
              style={scrollStyles.lorenzo}
            >
              {toLeet("Lorenzo")}
              <motion.div
                className={`hero-character-floating hero-character-trigger clickable ${isPressing ? 'pressing' : ''}`}
                onMouseDown={handlePressStart}
                onMouseUp={handlePressEnd}
                onMouseLeave={handlePressEnd}
                onTouchStart={handlePressStart}
                onTouchEnd={handlePressEnd}
                style={scrollStyles.character}
              >
                <AnimatePresence>
                  {isPressing && (
                    <motion.svg
                      className="press-progress-ring"
                      viewBox="0 0 100 100"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="var(--accent-neon)"
                        strokeWidth="5"
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * pressProgress) / 100}
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>
                <div className="hero-character-float">
                  <img src={isHackerMode ? lorenzoHackImg : lorenzoImg} alt="Stylized Character" />
                </div>
              </motion.div>
            </motion.span>
            <br />
            <motion.span
              className="frasconi-wrapper"
              style={scrollStyles.frasconi}
            >
              {toLeet("Frasconi")}
            </motion.span>
          </motion.h1>
        </div>

        <div className="hero-bottom">
          <motion.div
            className="hero-bio-short"
            style={scrollStyles.bio}
          >
            <p>{renderSubtitle()}</p>
          </motion.div>

          <motion.div
            className="hero-badges-stack"
            style={scrollStyles.badges}
          >
            <div className="badge-pill available">
              <span className="dot"></span>
              {toLeet("IT Security Engineer & Corporate AI Lead")}
            </div>
            <div className="badge-pill">
              {toLeet("ITALY")}
            </div>
            <div className="badge-pill">
              {toLeet("M.SC. CYBERSECURITY")}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );

  return (
    <section className="hero" id="home" ref={heroRef}>
      {hasNativeScrollTimeline ? (
        renderHeroContent({})
      ) : (
        <HeroScrollFallback targetRef={heroRef}>
          {renderHeroContent}
        </HeroScrollFallback>
      )}
    </section>
  );
};

export default Hero;
