import React from 'react';
import { motion } from "framer-motion";
import Title from "./Title";
import { testimonialsItems } from "../Constant/Data";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import { Navigation, Autoplay } from "swiper/modules";
import { RiStarFill, RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";

// Variants define kar diye (pehle fake imports thay)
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

const Testimonials = () => {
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
          title="What Our Clients Say"
          text="Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs."
        />

        {/* Card wrapper */}
        <motion.div variants={fadeIn}>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".prev-btn",
              nextEl: ".next-btn",
            }}
            autoplay={{
              delay: 300,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
              },
              1200: {
                slidesPerView: 2.5,
              }
            }}
            spaceBetween={30}
            loop={true}
            className="mt-10 lg:mt-14"
          >
            {testimonialsItems.map((item) => (
              <SwiperSlide key={item.id} className="border border-grey-15 p-6 rounded-xl">
                <div className="flex flex-col gap-4">
                  {/* Rating stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <RiStarFill key={i} className="text-yellow-500" size={20} />
                    ))}
                  </div>
                  {/* Client review */}
                   <p className="text-gray-300">{item.text}</p>
                  {/* Client info */}
                  <div className="flex items-center gap-4 mt-4">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      width={50}
                      height={50}
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="text-white font-semibold">{item.name}</h4>
                      <p className="text-sm text-gray-400">{item.location}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* navigation buttons */}
        <motion.div variants={fadeIn} className="flex items-center mt-10 gap-5">
          <button className="prev-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15 aspect-square">
            <RiArrowLeftSLine size={30} />
          </button>
          <button className="next-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15 aspect-square">
            <RiArrowRightSLine size={30} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonials;