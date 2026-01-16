import React from 'react';

const Event = () => {
  return (
    <div>
        <section className="bg-[#00e3ff] py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0060ff] mb-10">
          Event Agenda
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-md px-8 py-8">
            <h3 className="text-lg font-semibold text-[#1f4ddf] mb-6">
              Welcome &amp; Opening
            </h3>
            <p className="font-semibold text-sm text-slate-900 mb-4">
              Sudipto Mitra, CRO Simplilearn
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              Why capability-building is now a board-level issue and what’s
              changing in the workforce landscape.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-md px-8 py-8">
            <h3 className="text-lg font-semibold text-[#1f4ddf] mb-6">
              Keynote:
              <br />
              What Enterprise Leaders
              <br />
              Are Seeing on the Ground
            </h3>
            <p className="font-semibold text-sm text-slate-900 mb-4">
              Rob Lauber, Former CLO McDonald’s
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              A grounded view of how AI and AI agents are reshaping work,
              workflows, and leadership across industries.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-md px-8 py-8">
            <h3 className="text-lg font-semibold text-[#1f4ddf] mb-6">
              Lunch &amp; Executive
              <br />
              Conversation
            </h3>
            <p className="font-semibold text-sm text-slate-900 mb-4">
              Industry Experts Invited
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              What large enterprise talent ecosystems are learning about
              capability-building at scale.
            </p>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Event