/* eslint-disable @next/next/no-img-element */

export default function Highlights() {
  const HIGHLIGHTS = [
    {
      title: "AI-Powered Editing",
      description:
        "Transform weak descriptions into strong, impactful resume statements using AI.",
      icon: "/assets/ai.svg",
    },
    {
      title: "ATS Optimization",
      description:
        "Automatically check ATS issues and improve keyword match based on job descriptions.",
      icon: "/assets/ats.svg",
    },
    {
      title: "Professional Templates",
      description:
        "Switch between clean, minimal, creative, and modern templates instantly.",
      icon: "/assets/template.svg",
    },
  ];

  return (
    <section id="highlights" className="py-20 bg-[#050816]">
      <div className="container">
        <h2 className="text-3xl font-bold fade-in text-center md:text-left">
          Why ResumeCraft AI Stands Out
        </h2>
        <p className="subtext text-sm max-w-xl mt-3 fade-in text-center md:text-left">
          Advanced AI, ATS scoring, and clean templates designed to maximize your
          chances of getting hired.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          {HIGHLIGHTS.map((item, index) => (
            <div
              key={index}
              className="bg-[#111827] p-8 rounded-2xl shadow-xl border border-slate-800 hover-lift hover-card fade-in transition"
            >
              <img
                src={item.icon}
                alt={item.title}
                className="h-12 w-12 mb-4 fade-in mx-auto md:mx-0"
              />
              <h3 className="text-lg font-semibold text-white mt-2 text-center md:text-left">
                {item.title}
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed text-center md:text-left">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
