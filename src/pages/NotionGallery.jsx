import { projects } from '../data/portfolio';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotionGallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <div className="notion-page gallery-view">
      <div className="notion-header">
        <div className="breadcrumb">💼 My Work</div>
        <div className="view-tabs">
          <span className="tab active">Gallery view</span>
        </div>
      </div>
      <motion.div 
        className="notion-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={itemVariants} whileHover={{ scale: 1.02, y: -4 }}>
            <Link to={`/project/${project.id}`} className="notion-card" style={{ height: '100%' }}>
              <div className="card-image" style={{ backgroundImage: `url(${project.image})` }} />
              <div className="card-content">
                <span className="card-icon">📄</span>
                <h3 className="card-title">{project.title}</h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
