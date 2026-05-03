"use client"

import { motion } from "framer-motion"
import { FaFacebook, FaInstagram, FaPhone, FaMapMarkerAlt } from "react-icons/fa"

export default function Footer() {

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 px-6">

        {/* Clinic Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Udit Dental Clinic
          </h2>

          <p className="text-sm">
            Providing advanced dental treatments with modern technology and experienced professionals.
          </p>
        </motion.div>


        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#doctor" className="hover:text-white">Doctor</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </motion.div>


        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Our Services
          </h3>

          <ul className="space-y-2">
            <li>Teeth Whitening</li>
            <li>Dental Implants</li>
            <li>Root Canal</li>
            <li>Smile Design</li>
          </ul>
        </motion.div>


        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact
          </h3>

          <div className="space-y-3 text-sm">

            <p className="flex items-center gap-2">
              <FaMapMarkerAlt />
              Lucknow, Uttar Pradesh
            </p>

            <p className="flex items-center gap-2">
              <FaPhone />
              +91 9876543210
            </p>

            <div className="flex gap-4 mt-4 text-lg">
              <FaFacebook className="cursor-pointer hover:text-white"/>
              <FaInstagram className="cursor-pointer hover:text-white"/>
            </div>

          </div>
        </motion.div>

      </div>


      {/* Bottom Footer */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="border-t border-gray-700 mt-12 pt-6 text-center text-sm"
      >
        © {new Date().getFullYear()} Udit Dental Clinic. All Rights Reserved.
      </motion.div>

    </footer>
  )
}