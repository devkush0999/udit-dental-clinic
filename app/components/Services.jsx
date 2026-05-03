"use client"

import { motion } from "framer-motion"

const services = [
  "Teeth Whitening",
  "Root Canal",
  "Dental Implants",
  "Smile Makeover"
]

export default function Services() {

  return (
    <section id="services" className="py-20 bg-gray-50">

      <h2 className="text-center text-3xl font-bold mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">

        {services.map((service, i) => (

          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 bg-white rounded-xl shadow-lg text-center"
          >
            <h3 className="font-semibold text-lg">{service}</h3>
          </motion.div>

        ))}

      </div>

    </section>
  )
}