import React, { useEffect, useState } from 'react';
import { assets } from '../assets/assets';
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showMobileMenu]);

  return (
    <motion.div
      className="absolute top-0 left-0 w-full z-10"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Navbar main section */}
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <motion.img
          src={assets.logo}
          alt="logo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        />

        <ul className="hidden md:flex gap-7 text-white">
          <motion.a whileHover={{ scale: 1.1, color: "#cbd5e1" }} href="#Header">Home</motion.a>
          <motion.a whileHover={{ scale: 1.1, color: "#cbd5e1" }} href="#About">About</motion.a>
          <motion.a whileHover={{ scale: 1.1, color: "#cbd5e1" }} href="#Projects">Projects</motion.a>
          <motion.a whileHover={{ scale: 1.1, color: "#cbd5e1" }} href="#testimonails">Testimonials</motion.a>
        </ul>

        <motion.button
          className="hidden md:block bg-white px-8 py-2 rounded-full text-gray-800 font-medium hover:bg-gray-100 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Sign up
        </motion.button>

        <motion.img
          onClick={() => setShowMobileMenu(true)}
          className="md:hidden w-7 cursor-pointer"
          src={assets.menu_icon}
          alt="menu"
          whileTap={{ scale: 0.8 }}
        />
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            key="mobileMenu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-white flex flex-col items-center justify-center z-20"
          >
            <motion.img
              onClick={() => setShowMobileMenu(false)}
              className="absolute top-6 right-6 w-6 cursor-pointer"
              src={assets.cross_icon}
              alt="close"
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.3 }}
            />
            <ul className="flex flex-col items-center gap-5 text-lg font-medium">
              <a onClick={() => setShowMobileMenu(false)} href="#Header">Home</a>
              <a onClick={() => setShowMobileMenu(false)} href="#About">About</a>
              <a onClick={() => setShowMobileMenu(false)} href="#Projects">Projects</a>
              <a onClick={() => setShowMobileMenu(false)} href="#testimonails">Testimonials</a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Navbar;
