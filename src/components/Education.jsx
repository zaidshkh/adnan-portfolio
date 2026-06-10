import { useState } from 'react';
import { education } from '../data/portfolio';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Education() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="education" className="education-section">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="section-header">
          <span className="section-subtitle">EDUCATION</span>
        </div>
        <h2 className="section-title">EDUCATION</h2>
      </motion.div>
      
      <div className="accordion-container">
        {education.map((item, idx) => {
          const isOpen = openIndex === idx;
          
          return (
            <motion.div 
              className={`accordion-item ${isOpen ? 'open' : ''}`} 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <motion.div 
                className="accordion-header" 
                onClick={() => toggleAccordion(idx)}
                whileHover={{ backgroundColor: isOpen ? 'var(--accent-blue)' : '#edf2f7' }}
                transition={{ duration: 0.2 }}
              >
                <span className="degree-title">{item.degree}</span>
                <span className="accordion-icon">
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </motion.div>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div 
                    className="accordion-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="school-info"><strong>{item.school}</strong> • {item.location} • {item.date}</p>
                    <ul className="education-bullets">
                      {item.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
