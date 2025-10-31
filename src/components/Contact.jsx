import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { motion } from "framer-motion";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "55ec4c3f-e138-46df-aa68-d37b1051fcd2");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult("");
      toast.success("Form submitted successfully");
      event.target.reset();
    } else {
      setResult("Error");
      toast.error("Something went wrong. Try again!");
    }
  };

  return (
    <div
      id="contact"
      className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden bg-white"
    >
      {/* Heading */}
      <motion.h1
        className="text-2xl sm:text-4xl font-bold mb-2 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Contact{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          With Us
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-center text-gray-500 mb-12 max-w-80 mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Ready to make a move? Let's build your future together.
      </motion.p>

      {/* Form */}
      <motion.form
        onSubmit={onSubmit}
        className="max-w-2xl mx-auto text-gray-600 pt-8"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-wrap gap-4">
          {/* Name Field */}
          <motion.div
            className="w-full md:w-1/2 text-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <label>Your Name</label>
            <input
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2 focus:outline-none focus:border-blue-500"
              name="Name"
              type="text"
              placeholder="Your Name"
              required
            />
          </motion.div>

          {/* Email Field */}
          <motion.div
            className="w-full md:w-1/2 text-left"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <label>Your Email</label>
            <input
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2 focus:outline-none focus:border-blue-500"
              name="Email"
              type="email"
              placeholder="Your Email"
              required
            />
          </motion.div>
        </div>

        {/* Message Field */}
        <motion.div
          className="my-6 text-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <label>Message</label>
          <textarea
            className="w-full border border-gray-300 rounded py-3 px-4 mt-2 focus:outline-none focus:border-blue-500"
            name="Message"
            placeholder="Message"
            required
          ></textarea>
        </motion.div>

        {/* Button */}
        <motion.button
          className="bg-blue-600 text-white py-2 px-12 mb-10 rounded cursor-pointer hover:bg-blue-500 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {result ? result : "Send Message"}
        </motion.button>
      </motion.form>
    </div>
  );
};

export default Contact;
