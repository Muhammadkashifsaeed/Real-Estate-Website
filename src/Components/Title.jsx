import React from 'react';
import { motion } from "framer-motion";

// Variants define kar diye (pehle fake imports thay)
const fadeInUp = {
  hidden: { y: 50, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } }
};

const Title = ({ title, text, link }) => {
  return (
    <div className="flex justify-between items-center flex-wrap">
      {/* title */}
      <div>
        <motion.span variants={fadeIn} className="mb-2.5 block">
          <img src="/images/title-icon.svg" alt="icon" width={55} height={24} />
        </motion.span>
        <motion.h2 variants={fadeInUp}>{title}</motion.h2>
        <motion.p variants={fadeInUp} className="mt-3 max-w:730px">{text}</motion.p>
      </div>
      {/* btn */}
      {link && <motion.button variants={fadeInUp} className="primary-btn">{link}</motion.button>}
    </div>
  );
};

export default Title;