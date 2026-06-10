import { experience } from '../data/portfolio';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="experience" className="timeline-section">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="section-header">
          <span className="section-subtitle">WORK EXPERIENCE</span>
        </div>
        <h2 className="section-title">EXPERIENCE</h2>
      </motion.div>
      
      <div className="timeline-container">
        {experience.map((item, idx) => (
          <motion.div 
            className="timeline-item" 
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
          >
            <div className="timeline-icon-wrapper">
              <motion.div 
                className="timeline-icon" 
                style={{ backgroundColor: '#6c8ca3' }} /* muted slate blue */
                whileHover={{ scale: 1.2, rotate: -10 }}
              >
                <Briefcase size={16} color="#fff" />
              </motion.div>
              {idx !== experience.length - 1 && <div className="timeline-line"></div>}
            </div>
            
            <motion.div 
              className="timeline-card"
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="card-title">{item.company}</h3>
              <div className="card-subtitle">{item.role} <br/> {item.date}</div>
              
              <ul className="card-bullets">
                {item.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
