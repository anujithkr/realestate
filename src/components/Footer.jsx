import React from 'react';
import { assets } from '../assets/assets';
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.div
      id="Footer"
      className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start">
        {/* Logo + About */}
        <motion.div
          className="w-full md:w-1/3 mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img src={assets.logo_dark} alt="logo" />
          <p className="text-gray-400 mt-4 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Error sit
            odio laboriosam iusto ducimus exercitationem fuga corporis dolores
            odit ut repellendus consequatur facilis omnis est nisi velit, soluta
            facere non.
          </p>
        </motion.div>

        {/* Company Links */}
        <motion.div
          className="w-full md:w-1/5 mb-8 md:mb-0"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>
          <ul className="flex flex-col gap-2 text-gray-400">
            <a className="hover:text-white transition" href="#Header">
              Home
            </a>
            <a className="hover:text-white transition" href="#About">
              About Us
            </a>
            <a className="hover:text-white transition" href="#Projects">
              Projects
            </a>
            <a className="hover:text-white transition" href="#Contact">
              Contact Us
            </a>
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          className="w-full md:w-1/3"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white text-lg font-bold mb-4">
            Subscribe To Our Newsletter
          </h3>
          <p className="text-gray-400 mb-4 max-w-80">
            The latest news, articles, and resources — sent to your inbox weekly.
          </p>
          <div className="flex gap-2">
            <input
              className="p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto"
              type="email"
              placeholder="Enter your email"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-2 px-4 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Footer Bottom */}
      <motion.div
        className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Copyright 2025. All rights reserved.
      </motion.div>
    </motion.div>
  );
};

export default Footer;
