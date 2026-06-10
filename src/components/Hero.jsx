import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Parallax effects
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="home" className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Parallax Layer */}
      <motion.div 
        className="hero-bg-parallax"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: "url('/profile.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y: bgY,
          zIndex: 0
        }}
      />
      
      {/* Content Parallax Layer */}
      <motion.div 
        className="hero-content"
        style={{ y: textY, opacity: textOpacity, position: 'relative', zIndex: 1 }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="hero-title">
          <motion.span 
            className="greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Hi,
          </motion.span><br/>
          I'm Adnan
        </h1>
        <motion.a 
          href="/Adnan_Resume.pdf" 
          target="_blank" 
          className="btn-download"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          DOWNLOAD MY RESUME <span className="icon">⬇</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
