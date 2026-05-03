"use client"

import { motion } from "framer-motion"

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed w-full bg-white shadow-md z-50"
    >
      <div className="max-w-6xl mx-auto flex justify-between p-4">
        <h1 className="text-2xl font-bold text-blue-600">
          Udit Dental Clinic
        </h1>

        <div className="flex gap-6">
          <a href="#services">Services</a>
          <a href="#doctor">Doctor</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </motion.nav>
  )
}