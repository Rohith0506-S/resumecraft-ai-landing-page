/* eslint-disable @next/next/no-img-element */

export default function Features() {
  const FEATURES = [
    {
      title: "AI Resume Writer",
      description:
        "Generate professional, recruiter-optimized bullet points based on your experience.",
      icon: "/assets/ai.svg",
    },
    {
      title: "ATS Score Checker",
      description:
        "Instantly analyze your resume against ATS rules and get improvement suggestions.",
      icon: "/assets/ats.svg",
    },
    {
      title: "Modern Templates",
      description:
        "Choose from clean, modern, recruiter-approved designs that stand out.",
      icon: "/assets/template.svg",
    },
  ];

  return (
    <section id="features" className="py-20 bg-[#050816]">
      <div className="container">
        <h2 className="text-center text-3xl font-bold fade-in">
          Powerful Features to Land Your Job
        </h2>
        <p className="text-center subtext text-sm max-w-xl mx-auto mt-3 fade-in">
          Everything you need to build a strong, professional, ATS-friendly resume.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          {FEATURES.map((item, index) => (
            <div
              key={index}
              className="bg-[#111827] p-8 rounded-2xl shadow-md border border-slate-800 hover-lift hover-card fade-in transition"
            >
              <img
                src={item.icon}
                alt={item.title}
                className="h-12 w-12 mb-4 fade-in mx-auto md:mx-0"
              />
              <h3 className="text-lg font-semibold text-white mt-3 text-center md:text-left">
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
