import { aboutData } from '../data/portfolio';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Different parallax speeds for the polaroids
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const y4 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  
  const transforms = [y1, y2, y3, y4];

  return (
    <section ref={ref} id="about" className="about-section">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-header">
          <span className="section-subtitle">ABOUT ME</span>
        </div>
        
        <h2 className="section-title">WHO AM I?</h2>
        
        <div className="about-text">
          <p>{aboutData.text}</p>
        </div>
      </motion.div>
      
      <div className="polaroid-gallery">
        {aboutData.images.map((img, idx) => (
          <motion.div 
            className="polaroid" 
            key={idx}
            style={{ y: transforms[idx] }}
            initial={{ opacity: 0, rotate: idx % 2 === 0 ? -5 : 5 }}
            whileInView={{ opacity: 1, rotate: idx % 2 === 0 ? -2 : 2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, transition: { duration: 0.2 } }}
          >
            <img src={img.src} alt={img.caption} />
            <div className="caption">{img.caption}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
