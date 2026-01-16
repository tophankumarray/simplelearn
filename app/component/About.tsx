import React from "react";

const About = () => {
  return (
    <div>
      {/* Intro copy + big question */}
      <section className="bg-white text-slate-900 py-16 px-6 md:px-20">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Top email + button row */}
          <form
            className="flex flex-col md:flex-row gap-4 md:items-center"
            action="mailto:raytophankumar@gmail.com"
            method="POST"
            encType="text/plain"
          >
            <div className="w-full md:w-auto">
              <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 max-w-xs md:max-w-sm">
                <span className="text-lg">✉️</span>
                <input
                  type="email"
                  name="work_email"
                  placeholder="Enter your work email to confirm your attendance"
                  className="w-40 md:w-56 lg:w-64 h-9 bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="h-12 px-8 rounded-md bg-orange-400 text-white font-semibold text-sm hover:bg-orange-500 transition"
            >
              RSVP Now
            </button>
          </form>

          {/* Body text */}
          <p className="text-lg leading-relaxed text-slate-800">
            AI is accelerating change across every operational layer. Roles are
            shifting. Leadership models are collapsing and reforming. Frontline
            and mid-level managers will soon lead teams of people and
            intelligent agents.
          </p>

          <p className="text-lg leading-relaxed text-slate-800">
            But even the most advanced enterprises are asking the same question:
          </p>

          {/* Big centered question */}
          <div className="text-center space-y-2">
            <p className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Which capabilities will matter most,
            </p>
            <p className="text-2xl md:text-3xl font-extrabold text-slate-900">
              and how do we build them at scale?
            </p>
          </div>

          {/* Bottom paragraph */}
          <p className="text-lg leading-relaxed text-slate-800">
            This invite-only roundtable gathers CHROs, CLOs, and enterprise
            workforce leaders for a candid, senior-level discussion on what’s
            coming next.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
