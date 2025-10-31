import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "framer-motion";

const About = () => {
  return (
    <div
      id='About'
      className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'
    >
      {/* Heading Animation */}
      <motion.h1
        className='text-2xl sm:text-4xl font-bold mb-2'
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        About <span className='underline underline-offset-4 decoration-1 font-light'>Our Brand</span>
      </motion.h1>

      {/* Sub Text Animation */}
      <motion.p
        className='text-gray-500 max-w-80 text-center mb-8'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Passionate About Properties, Dedicated To Your Vision
      </motion.p>

      <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>

        {/* Image Animation */}
        <motion.img
          className='w-full sm:w-1/2 max-w-lg'
          src={assets.brand_img}
          alt=""
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />

        {/* Text + Stats Animation */}
        <motion.div
          className='flex flex-col items-center md:items-start mt-10 text-gray-600'
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
            {[
              { num: "10+", text: "Years of Excellence" },
              { num: "12+", text: "Projects Completed" },
              { num: "20+", text: "Mn. Sq. Ft. Delivered" },
              { num: "25+", text: "Ongoing Projects" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <p className='text-4xl font-medium text-gray-800'>{item.num}</p>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            className='my-10 max-w-lg'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed non asperiores,
            est eveniet voluptate, beatae optio ipsam numquam dolor repellat, ratione impedit 
            consectetur expedita. Cumque perspiciatis repellendus sapiente incidunt enim.
          </motion.p>

          <motion.button
            className='bg-blue-600 text-white px-8 py-2 rounded cursor-pointer'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Learn more
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default About
