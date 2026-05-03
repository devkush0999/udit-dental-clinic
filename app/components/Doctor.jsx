"use client"

import { motion } from "framer-motion"

export default function Doctor() {
  return (
    <section id="doctor" className="py-20">

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <motion.img
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          src="/doctor.jpg"
          className="rounded-xl shadow-lg"
        />

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Dr. Udit
          </h2>

          <p className="text-gray-600">
            Providing advanced dental treatments with 10+ years experience.
          </p>

        </motion.div>

      </div>

    </section>
  )
}