import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from "framer-motion";

const Testimonials = () => {
  return (
    <div
      id='testimonails'
      className='container mx-auto py-10 lg:px-32 w-full overflow-hidden'
    >
      {/* Heading Animation */}
      <motion.h1
        className='text-2xl sm:text-4xl font-bold mb-2 text-center'
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Customer{" "}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          Testimonials
        </span>
      </motion.h1>

      {/* Subtitle Animation */}
      <motion.p
        className='text-center text-gray-500 mb-12 max-w-80 mx-auto'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Real Stories from those who found home with us
      </motion.p>

      {/* Testimonials Grid */}
      <div className='flex flex-wrap justify-center gap-8'>
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
            className='max-w-[340px] border shadow-lg rounded px-8 py-12 text-center bg-white'
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(0,0,0,0.15)" }}
          >
            <motion.img
              className='w-20 h-20 rounded-full mx-auto mb-4'
              src={testimonial.image}
              alt={testimonial.alt}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            />
            <h2 className='text-xl text-gray-700 font-medium'>
              {testimonial.name}
            </h2>
            <p className='text-gray-500 mb-4 text-sm'>{testimonial.title}</p>

            {/* Rating stars */}
            <motion.div
              className='flex justify-center gap-1 text-red-500 mb-4'
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <img key={i} src={assets.star_icon} alt="" />
              ))}
            </motion.div>

            <motion.p
              className='text-gray-600'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {testimonial.text}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
