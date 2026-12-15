import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import lorenzoImg from '../images/lorenzo.png';
import { supportsViewTimeline } from '../utils/scrollSupport';
import './Footer.css';

const hasNativeViewTimeline = supportsViewTimeline();

const Footer = () => {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const footerRef = useRef(null);

  const [flyers, setFlyers] = useState([]);

  const triggerFly = () => {
    const flyerId = Date.now();
    const newFlyer = {
      id: flyerId,
      yStart: Math.random() * 100 - 10, // Full viewport range
      yEnd: (Math.random() - 0.5) * 60, // Random slant up or down
      rotation: Math.random() * 50 + 30, // 30 to 80 degrees
      duration: Math.random() * 2 + 2, // 2 to 4 seconds
    };
    
    setFlyers(prev => [...prev, newFlyer]);
    
    // Cleanup after finish
    setTimeout(() => {
      setFlyers(prev => prev.filter(f => f.id !== flyerId));
    }, 5000);
  };

  const footerBody = (
    <>
      <div className="footer-top-info">
        <p className="footer-sub-message font-mono">
          {t('footer.cta_sub')}
        </p>
      </div>

      <div className="footer-cta-container">
        <a href="mailto:lorenzo.frasconi99@gmail.com" className="giant-cta-link text-gradient">
          {t('footer.cta_main')}
        </a>
      </div>

      <div className="footer-info-grid">
        <div className="info-item">
          <span className="info-label font-mono">{t('footer.location_label')}</span>
          <span className="info-value">{t('footer.location_value')}</span>
        </div>
        <div className="info-item">
          <span className="info-label font-mono">{t('footer.social_label')}</span>
          <div className="info-socials">
            <a href="https://linkedin.com/in/lorenzo-frasconi" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/FRASCOH" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <div 
          className="info-item session-info-item clickable" 
          onClick={() => window.dispatchEvent(new CustomEvent('toggleTerminal'))}
        >
          <span className="info-label font-mono">SESSION_METADATA</span>
          <div className="sniffer-wrapper font-mono">
            <div className="sniffer-line">IP: 192.168.1.{Math.floor(Math.random() * 254) + 1}</div>
            <div className="sniffer-line">OS: {typeof window !== 'undefined' ? (window.navigator.platform.includes('Mac') ? 'macOS' : window.navigator.platform.includes('Win') ? 'Windows' : 'Linux') : 'UNKNOWN'}</div>
            <div className="sniffer-line status-secure">SECURE: TRUE</div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <a href="#home"><span className="font-mono">LF.</span></a>
        <p className="copyright">
          © {new Date().getFullYear()} <span className="clickable-name clickable" onClick={triggerFly}>Lorenzo Frasconi</span>. {t('footer.rights')}
        </p>
      </div>
    </>
  );

  return (
    <footer className="footer-giant" id="contact" ref={footerRef}>
      <AnimatePresence>
        {flyers.map(flyer => (
          <motion.img 
            key={flyer.id}
            src={lorenzoImg} 
            className="flying-avatar-easter"
            initial={{ x: '-100vw', y: `${flyer.yStart}vh`, rotate: flyer.rotation, opacity: 0 }}
            animate={{ x: '100vw', y: `${flyer.yStart + flyer.yEnd}vh`, rotate: flyer.rotation, opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: flyer.duration, 
              ease: "easeInOut",
              opacity: { duration: 0.4 }
            }}
          />
        ))}
      </AnimatePresence>

      {hasNativeViewTimeline ? (
        <div className="content-container footer-reveal">
          {footerBody}
        </div>
      ) : (
        <motion.div
          className="content-container"
          initial={prefersReducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {footerBody}
        </motion.div>
      )}
    </footer>
  );
};

export default Footer;
