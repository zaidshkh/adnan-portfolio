import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { motion } from 'framer-motion';

export default function NotionProject() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) return <div>Project not found</div>;

  return (
    <motion.div 
      className="notion-page project-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="notion-header">
        <div className="breadcrumb">
          <Link to="/gallery">💼 My Work</Link> / <span>{project.title}</span>
        </div>
      </div>
      
      <motion.div 
        className="project-banner" 
        style={{ backgroundImage: `url(${project.image})` }}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      />
      
      <motion.div 
        className="project-content"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1 className="project-title">{project.title}</h1>
        
        <div className="section-block">
          <h2 className="block-heading"><span className="emoji">✅</span> The process</h2>
          <div className="problem-statement">
            <strong>Problem Statement:</strong> {project.problem}
          </div>
          
          <ol className="process-list">
            {project.process.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="section-block">
          <h2 className="block-heading"><span className="emoji">🛠️</span> Skills Showcased</h2>
          <div className="skills-grid">
            {project.skills.map((skill, idx) => (
              <motion.div 
                className="skill-tag" 
                key={idx}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
