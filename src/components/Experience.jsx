import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    title: 'Independent Freelancer',
    company: 'Self-Employed',
    date: '2024 - Present',
    description: [
      'Designed and developed custom websites for clients, delivering responsive, user-friendly, and visually appealing interfaces.',
      'Utilized BMAD workflows to generate comprehensive PRDs and system architectures, optimizing LLM context for AI-assisted development.',
      'Accelerated development lifecycles using AI agentic workflows to automate unit testing, CI/CD configuration, and QA processes.'
    ]
  },
  {
    title: 'Software Engineer',
    company: 'Dhyan Networks and Technologies Pvt Ltd.',
    date: '2023 - 2024',
    description: [
      'Played a pivotal role in the development and enhancement of the web application Streetman (Communication Network Management System).',
      'Designed scalable multi-tenant features and reusable platform components for enterprise customers, ensuring high availability under growing loads.',
      'Improved API response time by 30% through optimizing database queries and business logic.',
      'Migrated 25% Streetman Application features from Jquery and Struts to Angular and Rest API framework.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section bg-alt">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Work Experience
        </motion.h2>
        
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              className="fluent-card experience-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="experience-header">
                <div className="experience-icon">
                  <Briefcase size={24} color="var(--color-brand)" />
                </div>
                <div>
                  <h3 className="experience-title">{exp.title}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                </div>
                <span className="experience-date">{exp.date}</span>
              </div>
              <ul className="experience-details">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
