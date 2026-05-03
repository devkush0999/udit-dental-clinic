"use client"

import { useState } from "react"

export default function BookingForm() {

  const [name,setName] = useState("")
  const [phone,setPhone] = useState("")

  const sendWhatsapp = () => {

    const message = `Appointment Request%0AName: ${name}%0APhone: ${phone}`

    window.open(`https://wa.me/919696340330?text=${message}`)
  }

  return (
    <section className="py-20 bg-blue-50">

      <div className="max-w-xl mx-auto bg-white p-10 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Book Appointment
        </h2>

        <input
          placeholder="Name"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          placeholder="Phone"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e)=>setPhone(e.target.value)}
        />

        <button
          onClick={sendWhatsapp}
          className="w-full bg-green-500 text-white py-3 rounded"
        >
          Book via WhatsApp
        </button>

      </div>

    </section>
  )
}