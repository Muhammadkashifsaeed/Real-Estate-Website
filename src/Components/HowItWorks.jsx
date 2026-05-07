import React from 'react';
import { motion } from "framer-motion";
import Title from "./Title";
import { howItWorksItems } from "../Constant/Data";

const StaggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } }
};
const fadeInUp = {
  hidden: { y: 50, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const HowItWorks = () => {
  return (
    <section className="section">
      <motion.div variants={StaggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="container">
        <Title title="Navigating the are Experience" text="At  we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works." />
        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-3">
           {howItWorksItems.map(item => (
            <motion.div variants={fadeInUp} key={item.id} className="border border-grey-15 p-5 .bg-gradient-to-br from-purple-500/20 to-purple-500/5">
              <p className="border-b border-grey-15 pb-3 text-neutral-400">{item.step}</p>
              <div><h4>{item.title}</h4><p className="mt-3.5">{item.text}</p></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;