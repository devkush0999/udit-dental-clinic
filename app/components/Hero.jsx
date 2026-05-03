"use client"

import { motion } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function Tooth3D() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </Float>
  )
}

export default function Hero() {

  const heroRef = useRef()

  useEffect(() => {

    gsap.from(heroRef.current, {
      opacity: 0,
      y: 100,
      duration: 1,
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top 80%"
      }
    })

  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* Animated Blobs */}

      <div className="absolute w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl opacity-40 animate-pulse top-0 left-0"></div>
      <div className="absolute w-[400px] h-[400px] bg-cyan-200 rounded-full blur-3xl opacity-40 bottom-0 right-0"></div>


      <div ref={heroRef} className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto px-6">


        {/* Text Section */}

        <div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold text-gray-800"
          >
            Beautiful Smile Starts Here
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-gray-600 text-lg"
          >
            Advanced dental care with modern technology at Udit Dental Clinic.
          </motion.p>

          <div className="flex gap-4 mt-8">

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-blue-600 text-white px-8 py-3 rounded-full"
            >
              Book Appointment
            </motion.button>

            <a
              href="https://wa.me/918299206978?text=Hello%20Udit%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
              className="border px-8 py-3 rounded-full"
            >
              WhatsApp
            </a>

          </div>

        </div>


        {/* 3D Tooth */}

        <div className="h-[400px]">

          <Canvas camera={{ position: [0, 0, 4] }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[2, 2, 5]} />
            <Tooth3D />
          </Canvas>

        </div>

      </div>

    </section>
  )
}