"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function ParallaxSection() {

  const ref = useRef()

  useEffect(() => {

    gsap.to(ref.current, {
      y: -100,
      scrollTrigger: {
        trigger: ref.current,
        scrub: true
      }
    })

  }, [])

  return (
    <section className="h-[400px] flex items-center justify-center bg-gray-50">

      <h2 ref={ref} className="text-4xl font-bold">
        Modern Dental Technology
      </h2>

    </section>
  )
}