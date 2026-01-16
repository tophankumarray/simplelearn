import React from "react";
import IMG from "../assets/logo.png";
import Image from "next/image";
import Nav from "../assets/nav.png"



const NavBar = () => {
  return (
    <div>
      <main className="min-h-screen bg-black text-white">
        {/* Hero */}
        <section
          className="relative h-screen w-full flex items-center"
          style={{
           backgroundImage: `url(${Nav.src})`,
          }}
        >
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 px-6 md:px-20 max-w-3xl space-y-6 -top-20">
            {/* Logo */}
            <div className="mb-10">
              <Image src={IMG} alt="Logo" />
            </div>

            {/* Invite pill + subtitle */}
            <div className="flex items-center gap-4 text-sm">
              {/* line 20 fixed here */}
              <span className="inline-flex items-center rounded-md bg-cyan-400 px-4 py-2 font-extrabold text-slate-900 shadow-lg">
                Invite-Only
              </span>
              <span className="text-teal-300">
                An Executive Roundtable · Lunch
              </span>
            </div>

            {/* Main heading */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-semibold text-orange-300 leading-snug">
                The Skills That Matter Next:
              </h1>
              <p className="text-2xl md:text-3xl text-orange-200 leading-snug">
                Preparing Your Workforce <br />
                &amp; Leaders for the AI Era
              </p>
            </div>

            {/* Date + location */}
            <div className="space-y-3 text-lg font-semibold">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📅</span>
                <span>February 20, 2026</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <span>Chamberlain’s Steak &amp; Fish House, Dallas</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default NavBar;
