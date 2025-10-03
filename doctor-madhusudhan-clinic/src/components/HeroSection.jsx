// src/components/HeroSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import AppointmentCard from './AppointmentCard';
import '../styles/HeroSection.css';

const HeroSection = ({ onBookAppointmentClick }) => {
  const doctorInfoVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const appointmentCardVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } },
  };

  return (
    <section className="hero-section">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <motion.div
          className="doctor-info"
          initial="hidden"
          animate="visible"
          variants={doctorInfoVariants}
        >
          <img src="/doctor-photo.jpg" alt="Dr. Madhusudhan" className="doctor-photo" />
          <h2>Dr. Madhusudhan</h2>
          <p>General Physician | Cardiologist</p>
          <p>Over 15 years of experience in patient care.</p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={appointmentCardVariants}
        >
          <AppointmentCard onBookAppointmentClick={onBookAppointmentClick} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;