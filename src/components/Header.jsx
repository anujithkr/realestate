import React from 'react'
import Navbar from './Navbar'
import { motion } from "framer-motion";

const Header = () => {
  return (
    <div
      className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden relative'
      style={{ backgroundImage: "url('/header_img.png')" }}
      id='Header'
    >
      <Navbar />

      <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>

        {/* Heading Animation */}
        <motion.h2
          className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20'
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Explore homes that fit your dreams
        </motion.h2>

        {/* Button Animation */}
        <motion.div
          className='space-x-6 mt-16'
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <a
            className='border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition'
            href="#Projects"
          >
            Projects
          </a>
          <a
            className='border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition'
            href="#contact"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  )
}

export default Header
