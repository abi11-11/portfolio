import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'Skynet',
    description: 'Geo Spatial application for agricultural purposes. Helps in monitoring and managing agricultural lands with spatial data.',
    tags: ['React', 'GeoSpatial', 'Web'],
    githubUrl: 'https://github.com/abi11-11/Skynet',
    liveUrl: '#'
  },
  {
    title: 'Eventhub',
    description: 'A comprehensive platform to create, manage, and book events seamlessly.',
    tags: ['React', 'Fullstack', 'Events'],
    githubUrl: 'https://github.com/abi11-11/eventhub',
    liveUrl: '#'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </motion.h2>
        
        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projects.map((project, index) => (
            <motion.div key={index} className="fluent-card project-card" variants={itemVariants}>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`GitHub repository for ${project.title}`}>
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
