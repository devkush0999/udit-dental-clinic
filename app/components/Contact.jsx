"use client"

import { motion } from "framer-motion"

export default function Contact() {

  return (
    <section id="contact" className="py-20 bg-blue-600 text-white text-center">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-bold"
      >
        Book Your Appointment Today
      </motion.h2>

      <button className="mt-6 px-8 py-3 bg-white text-blue-600 rounded-full">
        Call Now
      </button>

    </section>
  )
}