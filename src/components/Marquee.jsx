import { motion, useReducedMotion } from 'framer-motion';
import { supportsViewTimeline } from '../utils/scrollSupport';
import './Marquee.css';

const hasNativeViewTimeline = supportsViewTimeline();

const ITEMS = [
  'CYBERSECURITY',
  'CORPORATE AI',
  'IT PROJECT MANAGEMENT',
  'NIS2',
  'GDPR',
  'ISO 27001',
  'AGILE',
  'PENETRATION TESTING'
];

const MARQUEE_ITEMS = [...ITEMS, ...ITEMS, ...ITEMS];

const MarqueeTrack = () => (
  <div className="marquee-track">
    {MARQUEE_ITEMS.map((item, index) => (
      <div key={index} className="marquee-item">
        <span className="marquee-text">{item}</span>
        <span className="marquee-separator">•</span>
      </div>
    ))}
  </div>
);

const Marquee = () => {
  const prefersReducedMotion = useReducedMotion();

  if (hasNativeViewTimeline) {
    return (
      <div className="marquee-container">
        <MarqueeTrack />
      </div>
    );
  }

  return (
    <motion.div
      className="marquee-container"
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <MarqueeTrack />
    </motion.div>
  );
};

export default Marquee;
