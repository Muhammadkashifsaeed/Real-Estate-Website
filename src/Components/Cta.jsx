import React from 'react';
import { motion } from "framer-motion";

// Variants define kar rahe hain (same jaise Cards mein kiye thay)
const StaggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeInUp = {
  hidden: { y: 50, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } }
};

const Cta = () => {
  return (
    <motion.section
      variants={StaggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mt-16 py-16 border-y border-grey-15 relative"
    >
      <div className="container grid gap-10 lg:grid-cols-[1fr_0.3fr] items-center">
        {/* content */}
        <div>
          <motion.h1 variants={fadeInUp}>
            Start Your Real Estate Journey Today
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-5">
            Your dream property is just a click away. Whether you're looking for a new home,
            a strategic investment, or expert real estate advice, Estatein is here to assist you
            every step of the way. Take the first step towards your real estate goals and explore
            our available properties or get in touch with our team for personalized assistance.
          </motion.p>
        </div>
        {/* btn */}
        <motion.button variants={fadeInUp} className="secondary-btn max-w-max ml-auto">
          Explore Properties
        </motion.button>
      </div>
      {/* bg images */}
      <motion.div variants={fadeIn} className="absolute bottom-0 left-0 -z-10">
        <img src="/images/shape-2.svg" alt="shape" width={474} height={258} />
      </motion.div>
    </motion.section>
  );
};

export default Cta;