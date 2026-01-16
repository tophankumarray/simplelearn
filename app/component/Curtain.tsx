import React from 'react';
import Image from 'next/image';
import ChessImage from '../assets/chess.png';

const Curtain = () => {
  return (
    <div>
         <section className="bg-white text-slate-900 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-10">
        {/* Left content */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5a623] leading-snug max-w-xl">
            Go behind the curtain with real
            <br />
            examples and high-scale insights
          </h2>

          <p className="text-lg font-medium">You’ll walk away with:</p>

          <div className="space-y-5 text-sm md:text-base leading-relaxed">
            <div className="flex gap-3">
              <span className="w-1 bg-[#f5a623] rounded-full mt-1" />
              <p>
                A clear view of the leadership &amp; workforce capabilities that
                will matter most over the next 24–36 months.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="w-1 bg-[#f5a623] rounded-full mt-1" />
              <p>
                Insights from high-scale operating environments including the
                former CLO of McDonald’s on what truly scales and what breaks
                under pressure.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="w-1 bg-[#f5a623] rounded-full mt-1" />
              <p>
                Signals for where capability gaps may already be forming in your
                organization.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="w-1 bg-[#f5a623] rounded-full mt-1" />
              <p>
                Peer-validated perspectives from leaders running workforce,
                talent, and transformation ecosystems at scale.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="w-1 bg-[#f5a623] rounded-full mt-1" />
              <p>
                Actionable insights you can take straight into your next exec
                meeting.
              </p>
            </div>
          </div>

          {/* Bottom email + button */}
          <div className="pt-4 flex flex-col md:flex-row gap-4 md:items-center">
            <div className="flex-1">
              <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                <span className="text-lg">✉️</span>
                <span>Enter your work email to confirm your attendance</span>
              </div>
            </div>
            <button className="h-12 px-8 rounded-md bg-[#f5a623] text-white font-semibold text-sm hover:bg-[#f7b645] transition">
              RSVP Now
            </button>
          </div>
        </div>

        {/* Right image */}
        <div className="w-full lg:w-[320px] flex justify-center lg:justify-end">
          <div className="w-[260px] h-[260px] md:w-[320px] md:h-[320px]">
            {/* Replace with next/image */}
            <Image src={ChessImage} alt="Chess pieces"/>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Curtain