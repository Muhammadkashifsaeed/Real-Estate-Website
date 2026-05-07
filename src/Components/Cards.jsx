import React from 'react';
import { motion } from "framer-motion";
import { CardsItems } from "../Constant/Data";
import { RiArrowRightUpLine } from "@remixicon/react";

// Variants define karo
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

const Cards = () => {
  return (
    <motion.div
      variants={StaggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="container grid gap-2.5 border-y border-grey-15 py-3 rounded-2xl lg:grid-cols-2"
    >
      {CardsItems.map((item) => (
        <motion.div
          variants={fadeInUp}
          className="bg-grey-10 ring ring-grey-15 rounded-xl px-3.5 py-4"
          key={item.id}
        >
          <span className="flex justify-end mb-1.5 hover:text-white transition-colors cursor-pointer">
            <RiArrowRightUpLine size={24} />
          </span>
          <div className="max-w-max mx-auto">
            <img src={item.icon} alt={item.label} width={48} height={48} />
          </div>
          <p className="text-white text-center font-semibold mt-3.5">{item.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Cards;