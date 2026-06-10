import { Link } from 'react-router-dom';
import { portfolioCategories } from '../data/portfolio';
import { motion } from 'framer-motion';

export default function PortfolioCategories() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="section-header">
          <span className="section-subtitle">MY WORK</span>
        </div>
        
        <h2 className="section-title">RECENT WORK</h2>
        
        <motion.div className="categories-grid" variants={containerVariants}>
          {portfolioCategories.map((cat) => (
            <motion.div className="category-card" key={cat.id} variants={itemVariants}>
              <h3 className="category-title">{cat.title}</h3>
              <Link to="/gallery" target="_blank" rel="noopener noreferrer">
                <motion.img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="category-image"
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
