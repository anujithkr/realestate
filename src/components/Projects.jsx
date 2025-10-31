import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import { motion } from "framer-motion";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(projectsData.length);
      } else {
        setCardsToShow(1);
      }
    };
    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
    );
  };

  return (
    <div
      id='Projects'
      className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden'
    >
      {/* Heading Animation */}
      <motion.h1
        className='text-2xl sm:text-4xl font-bold mb-2 text-center'
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Projects{" "}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          Completed
        </span>
      </motion.h1>

      {/* Subtitle Animation */}
      <motion.p
        className='text-center text-gray-500 mb-8 max-w-80 mx-auto'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Crafting Spaces, Building Legacies — Explore Our Portfolio
      </motion.p>

      {/* Slider buttons */}
      <motion.div
        className='flex justify-end items-center mb-8'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevProject}
          className='p-3 bg-gray-200 rounded mr-2 cursor-pointer'
          aria-label='Previous Project'
        >
          <img src={assets.left_arrow} alt="Previous" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextProject}
          className='p-3 bg-gray-200 rounded cursor-pointer'
          aria-label='Next Project'
        >
          <img src={assets.right_arrow} alt="Next" />
        </motion.button>
      </motion.div>

      {/* Project slider container */}
      <div className='overflow-hidden'>
        <motion.div
          className='flex gap-8 transition-transform duration-500 ease-in-out'
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {projectsData.map((project, index) => (
            <motion.div
              className='relative flex-shrink-0 w-full sm:w-1/4'
              key={index}
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.7,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
            >
              <img
                src={project.image}
                alt={project.title}
                className='rounded-lg shadow-md'
              />
              <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                <motion.div
                  className='inline-block bg-white w-3/4 px-4 py-2 shadow-md rounded'
                  whileHover={{ scale: 1.05 }}
                >
                  <h2 className='text-xl font-semibold text-gray-800'>
                    {project.title}
                  </h2>
                  <p className='text-gray-500 text-sm'>
                    {project.price} <span>|</span> {project.location}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
