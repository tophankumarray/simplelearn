import React from 'react'

const Explore = () => {
  return (
    <div>
      {/* What We'll Explore */}
      <section className="bg-[#e7f0ff] py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#f5a623] mb-3">
            What We’ll Explore
          </h2>
          <p className="text-lg text-slate-800 mb-10">
            The critical shifts every enterprise must plan for:
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {/* 1 */}
            <div className="bg-white rounded-2xl shadow-md px-7 py-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl text-blue-500">↻</span>
                <h3 className="font-semibold text-lg text-slate-900">
                  Skills Decay
                </h3>
              </div>
              <p className="text-sm text-slate-700">
                every 2–3 years <br /> faster for technical skills
              </p>
            </div>

            {/* 2 */}
            <div className="bg-white rounded-2xl shadow-md px-7 py-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl text-blue-500">▦</span>
                <h3 className="font-semibold text-lg text-slate-900">
                  Manager Role Shift
                </h3>
              </div>
              <p className="text-sm text-slate-700">
                orchestrating <br /> people + AI agents
              </p>
            </div>

            {/* 3 */}
            <div className="bg-white rounded-2xl shadow-md px-7 py-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl text-blue-500">📊</span>
                <h3 className="font-semibold text-lg text-slate-900">
                  Leaders + AI Co-Pilots
                </h3>
              </div>
              <p className="text-sm text-slate-700">
                requires sensemaking <br /> and systems thinking
              </p>
            </div>

            {/* 4 */}
            <div className="bg-white rounded-2xl shadow-md px-7 py-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl text-blue-500">🛡️</span>
                <h3 className="font-semibold text-lg text-slate-900">
                  Frontline Capability
                </h3>
              </div>
              <p className="text-sm text-slate-700">
                now depends <br /> on digital fluency
              </p>
            </div>

            {/* 5 */}
            <div className="bg-white rounded-2xl shadow-md px-7 py-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl text-blue-500">🧠</span>
                <h3 className="font-semibold text-lg text-slate-900">
                  Core Human Capabilities
                </h3>
              </div>
              <p className="text-sm text-slate-700">
                analytical reasoning <br /> and scenario planning
              </p>
            </div>

            {/* 6 */}
            <div className="bg-white rounded-2xl shadow-md px-7 py-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl text-blue-500">🚀</span>
                <h3 className="font-semibold text-lg text-slate-900">
                  Winning Organizations
                </h3>
              </div>
              <p className="text-sm text-slate-700">
                predict skills <br /> ahead of demand
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Explore