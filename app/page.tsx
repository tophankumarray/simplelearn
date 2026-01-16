import About from "./component/About";
import Curtain from "./component/Curtain";
import Event from "./component/Event";
import Explore from "./component/Explore";
import Feature from "./component/Feature";
import Footer from "./component/Footer";
import NavBar from "./component/NavBar";

export default function Home() {
  return (
    // <main className="min-h-screen bg-slate-900 text-white">
    //   {/* Hero */}
    //   <section className="relative overflow-hidden">
    //     <div className="h-[420px] w-full bg-[url('/hero-bg.jpg')] bg-cover bg-center flex items-end">
    //       <div className="w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent px-6 md:px-20 pb-10">
    //         <div className="max-w-3xl space-y-3">
    //           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500 text-sm font-medium">
    //             <span>Invite-Only</span>
    //             <span className="text-slate-900">Executive Roundtable · Lunch</span>
    //           </div>
    //           <h1 className="text-3xl md:text-4xl font-semibold leading-snug">
    //             The Skills That Matter Next: <br />
    //             Preparing Your Workforce & Leaders for the AI Era
    //           </h1>
    //           <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm md:text-base text-slate-100">
    //             <div className="flex items-center gap-2">
    //               <span>📅</span>
    //               <span>February 20, 2026</span>
    //             </div>
    //             <div className="flex items-center gap-2">
    //               <span>📍</span>
    //               <span>Chamberlain’s Steak & Fish House, Dallas</span>
    //             </div>
    //           </div>
    //           <div className="mt-6 flex flex-col md:flex-row gap-3 md:items-center">
    //             <input
    //               type="email"
    //               placeholder="Enter your work email to confirm your attendance"
    //               className="w-full md:w-[380px] rounded-md bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
    //             />
    //             <button className="h-12 px-8 rounded-md bg-orange-400 text-slate-900 font-semibold hover:bg-orange-300 transition">
    //               RSVP Now
    //             </button>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </section>
    //   {/* What we'll explore */}
    //   <section className="bg-slate-50 text-slate-900 py-16 px-6 md:px-20">
    //     <div className="max-w-5xl mx-auto">
    //       <h2 className="text-xl font-semibold text-orange-500 mb-2">
    //         What We’ll Explore
    //       </h2>
    //       <p className="text-slate-600 mb-8 max-w-3xl">
    //         The critical shifts every enterprise must plan for as AI reshapes roles,
    //         capabilities, and leadership expectations.
    //       </p>

    //       <div className="grid gap-6 md:grid-cols-3">
    //         {[
    //           { title: "Skills Decay", text: "Every 2–3 years, faster for technical skills." },
    //           { title: "Manager Role Shift", text: "Orchestrating people + AI agents." },
    //           { title: "Leaders + AI Co-Pilots", text: "Requires sensemaking and systems thinking." },
    //           { title: "Frontline Capability", text: "Now depends on digital fluency." },
    //           { title: "Core Human Capabilities", text: "Analytical reasoning and scenario planning." },
    //           { title: "Winning Organizations", text: "Predict skills ahead of demand." },
    //         ].map((item) => (
    //           <div
    //             key={item.title}
    //             className="rounded-xl bg-white shadow-md px-5 py-6 border border-slate-100"
    //           >
    //             <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
    //             <p className="text-sm text-slate-600">{item.text}</p>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   {/* Event agenda */}
    //   <section className="bg-cyan-400 py-16 px-6 md:px-20">
    //     <div className="max-w-5xl mx-auto">
    //       <h2 className="text-2xl font-semibold mb-8 text-sky-900">Event Agenda</h2>
    //       <div className="grid gap-6 md:grid-cols-3">
    //         <div className="bg-white rounded-xl shadow-md px-6 py-6 text-slate-900">
    //           <h3 className="font-semibold mb-2 text-sky-700">Welcome & Opening</h3>
    //           <p className="text-sm font-medium mb-2">Sudipto Mitra, CRO Simplilearn</p>
    //           <p className="text-sm text-slate-600">
    //             Why capability-building is now a board-level issue and what’s changing in the workforce landscape.
    //           </p>
    //         </div>
    //         <div className="bg-white rounded-xl shadow-md px-6 py-6 text-slate-900">
    //           <h3 className="font-semibold mb-2 text-sky-700">
    //             Keynote: What Enterprise Leaders Are Seeing on the Ground
    //           </h3>
    //           <p className="text-sm font-medium mb-2">Rob Lauber, Former CLO McDonald’s</p>
    //           <p className="text-sm text-slate-600">
    //             A grounded view of how AI and AI agents are reshaping work, workflows, and leadership across industries.
    //           </p>
    //         </div>
    //         <div className="bg-white rounded-xl shadow-md px-6 py-6 text-slate-900">
    //           <h3 className="font-semibold mb-2 text-sky-700">
    //             Lunch & Executive Conversation
    //           </h3>
    //           <p className="text-sm font-medium mb-2">Industry Experts Invited</p>
    //           <p className="text-sm text-slate-600">
    //             What large enterprise talent ecosystems are learning about capability-building at scale.
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //   </section>
    //   {/* Featured speakers */}
    //   <section className="bg-blue-700 py-16 px-6 md:px-20 text-white">
    //     <div className="max-w-5xl mx-auto">
    //       <h2 className="text-2xl font-semibold mb-8">Featured Speakers</h2>
    //       <div className="grid gap-8 md:grid-cols-3">
    //         {[
    //           {
    //             name: "Rob Lauber",
    //             role:
    //               "Global workforce and capability-building leader, former SVP & CLO at McDonald’s.",
    //           },
    //           {
    //             name: "Krishna Kumar",
    //             role:
    //               "Founder and CEO of Simplilearn, working with enterprises on AI-driven workforce transformation.",
    //           },
    //           {
    //             name: "Sudipto Mitra",
    //             role:
    //               "Chief Revenue Officer at Simplilearn with 20+ years leading large-scale change.",
    //           },
    //         ].map((speaker) => (
    //           <div key={speaker.name} className="space-y-3">
    //             <div className="h-40 rounded-xl bg-slate-200/20" />
    //             <h3 className="font-semibold text-lg">{speaker.name}</h3>
    //             <p className="text-sm text-blue-100 leading-relaxed">{speaker.role}</p>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   {/* Bottom CTA + footer */}
    //   <section className="bg-slate-900 text-white py-10 px-6 md:px-20">
    //     <div className="max-w-5xl mx-auto space-y-6">
    //       <div className="flex flex-col md:flex-row md:items-center gap-4">
    //         <p className="font-semibold text-lg">Space is limited.</p>
    //         <div className="flex flex-col md:flex-row gap-3 md:ml-auto md:items-center w-full md:w-auto">
    //           <input
    //             type="email"
    //             placeholder="Enter your work email to confirm your attendance"
    //             className="w-full md:w-[360px] rounded-md bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
    //           />
    //           <button className="h-12 px-8 rounded-md bg-orange-400 text-slate-900 font-semibold hover:bg-orange-300 transition">
    //             RSVP Now
    //           </button>
    //         </div>
    //       </div>
    //       <div className="flex flex-col md:flex-row md:items-center justify-between text-xs text-slate-400 gap-2">
    //         <span className="font-semibold text-white">simplilearn</span>
    //         <span>© 2009–2025 · Simplilearn Solutions. All Rights Reserved.</span>
    //       </div>
    //     </div>
    //   </section>
    // </main>

    <>
    <NavBar/>
    <About/>
    <Explore/>
    <Feature/>
    <Curtain/>
    <Event/>
    <Footer/>
    </>
  );
}
