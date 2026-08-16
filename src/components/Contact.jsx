import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section bg-alt">
      <div className="container">
        <motion.div 
          className="contact-container fluent-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-content">
            <h2 className="contact-title">Let's Connect</h2>
            <p className="contact-text">
              I'm currently available for freelance work and full-time opportunities. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="contact-info">
              <a href="mailto:abishekvaradha23@gmail.com" className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={20} />
                </div>
                <span>abishekvaradha23@gmail.com</span>
              </a>
              
              <a href="tel:+918248445022" className="contact-item">
                <div className="contact-icon-wrapper">
                  <Phone size={20} />
                </div>
                <span>+91 8248445022</span>
              </a>
              
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <span>Coimbatore</span>
              </div>
            </div>
            
            <a href="mailto:abishekvaradha23@gmail.com" className="btn btn-primary contact-cta">
              Say Hello
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
