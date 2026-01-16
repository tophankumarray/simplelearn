import React from "react";
import Person from "../assets/person1.png";
import Person2 from "../assets/person2.png";
import Person3 from "../assets/person3.png";
import Image from "next/image";

const Feature = () => {
  return (
    <div>
      {/* Featured Speakers */}
      <section className="bg-[#0d63e5] text-white py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#f5a623] mb-10">
            Featured Speakers
          </h2>

          <div className="space-y-12">
            {/* Speaker 1 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Photo */}
              <div className="w-65 h-65  rounded-md overflow-hidden shrink-0">
                <Image src={Person} alt="person"/>
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-[#26d0ff] mb-3">
                  Rob Lauber
                </h3>
                <p className="text-sm leading-relaxed">
                  Rob Lauber is a global workforce and capability-building
                  leader with over 25 years of experience helping organizations
                  prepare leaders and frontline teams for change. Most recently,
                  he served as SVP and Chief Learning Officer at McDonald’s,
                  leading learning and development across 37,000+ restaurants
                  worldwide. His perspective is especially relevant as
                  organizations rethink leadership and capability models in the
                  age of AI.
                </p>
              </div>
            </div>

            {/* Speaker 2 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Photo */}
              <div className="w-65 h-65 rounded-md overflow-hidden shrink-0">
                 <Image src={Person2} alt="person"/>
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-[#26d0ff] mb-3">
                  Krishna Kumar
                </h3>
                <p className="text-sm leading-relaxed">
                  Krishna Kumar is the Founder and CEO of Simplilearn, working
                  closely with enterprises navigating workforce transformation
                  driven by AI and digital change. At the center of the learning
                  and skills ecosystem, he brings a unique perspective on how
                  roles, leadership expectations, and capabilities are evolving
                  across industries. Through direct engagement with enterprise
                  leaders and education partners, he sees what scales, and what
                  doesn’t, in building workforce readiness for the AI era,
                  offering a cross-enterprise view of the priorities shaping
                  workforce strategy today.
                </p>
              </div>
            </div>

            {/* Speaker 3 */}
            <div className="flex flex-col md:flex-row gap-6 items-start mb-10">
              {/* Photo */}
              <div className="w-65 h-65  rounded-md overflow-hidden shrink-0">
                 <Image src={Person3} alt="person"/>
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-[#26d0ff] mb-3">
                  Sudipto Mitra
                </h3>
                <p className="text-sm leading-relaxed">
                  Sudipto Mitra is a senior transformation and growth leader
                  with over 20 years of experience helping enterprises navigate
                  large-scale change across technology, operations, and talent.
                  As Chief Revenue Officer at Simplilearn, he works with
                  executive teams to address workforce capability gaps as AI
                  reshapes roles and operating models. He previously held
                  leadership roles at Accenture, IBM Consulting, and WorkFusion.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sudipto + Additional Perspectives */}
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Additional Expert Perspectives banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0fa2ff] via-[#1bb0ff] to-[#2096ff] px-8 py-8 md:py-10">
            <h4 className="text-xl font-semibold text-[#12ffe4] mb-3">
              Additional Expert Perspectives
            </h4>
            <p className="text-sm md:text-base leading-relaxed">
              Invited experts from leading consulting and enterprise learning
              organizations will contribute short perspectives, offering insight
              into how large organizations are evolving skills and leadership
              models in the AI era.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Feature;
