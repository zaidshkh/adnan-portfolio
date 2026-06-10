import { motion } from 'framer-motion';

export default function SkeletonLoader() {
  return (
    <motion.div 
      className="skeleton-container"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="skeleton-sidebar">
        <div className="skeleton-box skel-avatar"></div>
        <div className="skeleton-box skel-text-short"></div>
        <div className="skeleton-box skel-text-short" style={{ width: '80px' }}></div>
      </div>
      <div className="skeleton-main">
        <div className="skeleton-box skel-title"></div>
        <div className="skeleton-box skel-title" style={{ width: '40%' }}></div>
        <div className="skeleton-box skel-btn"></div>
        
        <div style={{ marginTop: '100px' }}>
          <div className="skeleton-box skel-text-short" style={{ marginBottom: '40px' }}></div>
          <div className="skeleton-box skel-text-long"></div>
          <div className="skeleton-box skel-text-long"></div>
          <div className="skeleton-box skel-text-long" style={{ width: '80%' }}></div>
        </div>
      </div>
    </motion.div>
  );
}
