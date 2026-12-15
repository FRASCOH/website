import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { supportsScrollTimeline } from '../utils/scrollSupport';
import './ScrollProgress.css';

const hasNativeScrollTimeline = supportsScrollTimeline();

const SECTIONS = [
  { id: 'home', label: '01' },
  { id: 'about', label: '02' },
  { id: 'projects', label: '03' },
  { id: 'contact', label: '04' }
];

const ScrollProgressMarkers = () => (
  <div className="section-markers">
    {SECTIONS.map((section) => (
      <div key={section.id} className="marker-group">
        <div className="marker-dot"></div>
        <span className="marker-label font-mono">{section.label}</span>
      </div>
    ))}
  </div>
);

const ScrollProgressFallback = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  return (
    <motion.div className="scroll-progress-container" style={{ opacity }} aria-hidden="true">
      <div className="scroll-track">
        <motion.div className="scroll-fill" style={{ scaleY }} />
      </div>
      <ScrollProgressMarkers />
    </motion.div>
  );
};

const ScrollProgress = () => {
  if (!hasNativeScrollTimeline) {
    return <ScrollProgressFallback />;
  }

  return (
    <div className="scroll-progress-container" aria-hidden="true">
      <div className="scroll-track">
        <div className="scroll-fill" />
      </div>
      <ScrollProgressMarkers />
    </div>
  );
};

export default ScrollProgress;
