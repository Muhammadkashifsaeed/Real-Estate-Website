import React from 'react';
import { motion } from "framer-motion";
import { RiMailLine, RiSendPlaneFill } from "@remixicon/react";
import { footerItems, socialIcons } from "../Constant/Data";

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

const Footer = () => {
  return (
    <footer className="pt-20">
      <motion.div
        variants={StaggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-8 lg:gap-24"  // fixed class
      >
        {/* footer top */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr] lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr_0.5fr_0.7fr] lg:gap-12">
          {/* logo section */}
          <motion.div variants={fadeInUp}>
            <img src="/images/logo.png" alt="footer logo" width={114} height={34} />
            {/* input field */}
            <div className="flex items-center gap-1.5 .max-w-[305px] w-full relative mt-6">
              <span className="absolute top-1/2 left-4 -translate-y-1/2">
                <RiMailLine size={20} />
              </span>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-full p-5 pl-12 outline-none border border-grey-15 rounded-lg focus:border-purple-700"
              />
              <button className="absolute top-1/2 right-4 -translate-y-1/2 hover:text-purple-600 transition-colors">
                <RiSendPlaneFill size={20} />
              </button>
            </div>
          </motion.div>

          {/* footer lists */}
          {footerItems.map(item => (
            <motion.div variants={fadeInUp} key={item.id}>
              <p className="font-semibold text-white mb-2">{item.title}</p>
              <ul className="space-y-1.5">
                {item.links.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="hover:underline hover:text-white transition">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* footer bottom */}
        <div className="flex flex-wrap justify-between items-center pt-6 border-t border-grey-20 pb-12">
          <motion.p variants={fadeInUp}>
            &copy; {new Date().getFullYear()} Estatein. All Rights Reserved.
          </motion.p>
          <a href="#" className="hover:underline hover:text-white">
            Terms & conditions
          </a>
          <motion.div variants={fadeInUp} className="flex items-center gap-2 flex-wrap">
            {socialIcons.map((item, index) => (
              <motion.a variants={fadeInUp} href="#" key={index}
                className="w-12 h-12 bg-grey-10 flex items-center justify-center rounded-full hover:bg-grey-20 transition-colors"
              >
                <item.icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;