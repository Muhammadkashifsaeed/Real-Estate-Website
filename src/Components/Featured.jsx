import React from 'react';
import { motion } from "framer-motion";
import Title from "./Title";
import { featuredItems as FeaturedItems } from "../Constant/Data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";

// Variants define kar diye (pehle fake import tha)
const StaggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Featured = () => {
  return (
    <section className="section">
      <motion.div
        variants={StaggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* title */}
        <Title
          title="Featured Properties"
          text="Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through . Click 'View Details' for more information."
          link="view All properties"
        />

        {/* card wrapper */}
        <motion.div variants={fadeIn}>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            navigation={{
              prevEl: ".prev-btn",
              nextEl: ".next-btn"
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
              },
              1200: {
                slidesPerView: 2.5,
              }
            }}
            className="mt-10 lg:mt-16"
          >
            {FeaturedItems.map((item) => (
              <SwiperSlide key={item.id} className="border border-grey-15 p-6 rounded-xl">
                <div>
                  <img
                    src={item.img}
                    alt={item.title}
                    width={354}
                    height={255}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="mt-3.5">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                  <div className="flex items-center flex-wrap gap-1.5 my-5">
                    {item.icons.map((icon, index) => (
                      <div key={index} className="ring ring-grey-15 rounded-[28px] flex gap-1.5 p-3 bg-grey-10">
                        <span>
                           <img src={icon.icon} alt="icon" width={20} height={20} />
                         </span>
                        <p className="text-sm">{icon.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center flex-wrap gap-6">
                    <p className="grid gap-6 font-semibold">
                      Price <span className="text-white text-lg">{item.price}</span>
                    </p>
                    <button className="secondary-btn">View Property</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* navigation buttons - typo fix: mption.div ab motion.div */}
        <motion.div variants={fadeIn} className="flex items-center mt-10 gap-5">
          <button className="prev-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15">
            <RiArrowLeftSLine size={30} />
          </button>
          <button className="next-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15">
            <RiArrowRightSLine size={30} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Featured;