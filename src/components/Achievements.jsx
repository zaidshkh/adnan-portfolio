import { achievements } from '../data/portfolio';
import { Trophy, Medal, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const getColor = (color) => {
  switch(color) {
    case 'blue': return '#7b90a6'; // muted slate blue
    case 'red': return '#c28787'; // muted rose
    case 'yellow': return '#c4a77d'; // muted sand
    default: return '#7b90a6';
  }
};

const getIcon = (idx) => {
  if (idx === 0) return <Trophy size={16} color="#fff" />;
  if (idx === 1) return <Medal size={16} color="#fff" />;
  return <Star size={16} color="#fff" />;
};

export default function Achievements() {
  return (
    <section id="achievements" className="timeline-section">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="section-header">
          <span className="section-subtitle">MY AWARDS AND ACHIEVEMENTS</span>
        </div>
        <h2 className="section-title">ACHIEVEMENTS</h2>
      </motion.div>
      
      <div className="timeline-container">
        {achievements.map((item, idx) => (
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
                style={{ backgroundColor: getColor(item.color) }}
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                {getIcon(idx)}
              </motion.div>
              {idx !== achievements.length - 1 && <div className="timeline-line"></div>}
            </div>
            
            <motion.div 
              className="timeline-card"
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="card-title">{item.title}</h3>
              <div className="card-subtitle">{item.subtitle}</div>
              <p className="card-text">{item.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
