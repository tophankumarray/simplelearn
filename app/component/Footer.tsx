import React from 'react'
import BGImage from '../assets/footer.png'
import Image from "next/image";
import IMG from "../assets/logo.png";


const Footer = () => {
  return (
    <div>
         <section
      className="relative w-full bg-cover bg-center text-white"
      style={{ 
        backgroundImage: `url(${BGImage.src})`,

       }} // save image in /public
    >
      {/* dark overlay if you want slightly dimmer bg */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-20 py-12 md:py-16">
        {/* Top row: text + input + button */}
        <div className="flex flex-col gap-4">
          <p className="text-xl font-semibold">Space is limited.</p>

          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <div className="flex-1">
              <div className="flex items-center gap-3 rounded-md bg-white/90 px-4 py-3 text-sm text-slate-700">
                <span className="text-lg">✉️</span>
                <span>Enter your work email to confirm your attendance</span>
              </div>
            </div>

            <button className="h-12 px-8 rounded-md bg-[#f5a623] text-white font-semibold text-sm border-2 border-[#35a7ff] hover:bg-[#f6b746] transition">
              RSVP Now
            </button>
          </div>
        </div>

        {/* Bottom logo + copyright */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <Image src={IMG} alt="Logo" />
          <span className="text-xs md:text-sm">
            © 2009–2025 · Simplilearn Solutions. All Rights Reserved.
          </span>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Footer