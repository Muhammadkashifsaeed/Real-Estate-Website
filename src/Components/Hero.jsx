import React from 'react';
import { motion } from "framer-motion";
import { heroStats } from "../Constant/Data";
import { RiArrowRightUpLongLine } from "@remixicon/react";

// Variants define kar diye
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

function Hero() {
  return (
    <section className="max-lg:py-4">
      <motion.div
        variants={StaggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-14 lg:grid-cols-2"
      >
        {/* content */}
        <div className="flex flex-col justify-center md:py-12">
          <motion.h1 variants={fadeInUp} className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Discover Your Dream Property with Estatein
          </motion.h1>
          <motion.p variants={fadeInUp} className="max-w:640px my-4 md:my-8">
            Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.
          </motion.p>
          {/* btn wrapper */}
          <div className="flex gap-3.5">
            <motion.button variants={fadeInUp} className="primary-btn">Learn More</motion.button>
            <motion.button variants={fadeInUp} className="secondary-btn">Browse Properties</motion.button>
          </div>
          {/* stats wrapper */}
          <div className="grid gap-3 mt-10 lg:mt-12 grid-cols-2 sm:grid-cols-3">
            {heroStats.map(item => (
              <motion.div
                variants={fadeInUp}
                key={item.id}
                className={`border border-grey-15 bg-grey-10 px-5 py-3.5 rounded-xl text-center lg:text-left ${item.id === 3 ? 'max-sm:col-span-2' : ''}`}
              >
                <h3 className="text-white font-semibold text-3xl">
                  {item.id === 2 ? `${item.value}k+` : item.value}
                </h3>
                <p>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
        {/* banner */}
        <motion.figure variants={fadeIn} className="relative">
          <img
            src="/images/hero-banner.png"
            alt="hero banner"
            width={690}
            height={622}
            className="w-full h-full object-cover"
          />
          {/* animated text */}
           <div className="absolute max-lg:bottom-15 max-lg:left-1/2 max-lg:-translate-x-1/2 lg:top-10 lg:left-16 bg-grey-08 rounded-full p-2.5 aspect-square ring ring-grey-15">
             <div className="relative">
               <img
                 src="/images/text-shape.svg"
                 width={106}
                 height={106}
                 alt="text shape"
               />
              <button className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-grey-10 w-14 h-14 flex items-center justify-center ring ring-grey-15 rounded-full hover:text-white transition-colors">
                <RiArrowRightUpLongLine size={24} />
              </button>
            </div>
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
}

export default Hero;