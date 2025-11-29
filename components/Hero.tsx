import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#4f46e5] to-[#312e81]">
      <div className="container grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* LEFT */}
        <div className="md:col-span-7 text-center md:text-left">
          <h1 className="fade-in text-4xl md:text-5xl font-extrabold leading-tight">
            Build a{" "}
            <span className="gradient-text">job-winning</span>{" "}
            resume in minutes.
          </h1>

          <p className="fade-in delay-100 mt-4 text-lg subtext max-w-2xl mx-auto md:mx-0 text-indigo-100/80">
            ResumeCraft AI helps you convert experience into impact — AI-generated
            bullets, ATS scoring, and recruiter-friendly templates so you get noticed.
          </p>

          <div className="fade-in delay-200 mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#pricing"
              className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold shadow-md hover:bg-gray-100 transition hover-lift"
            >
              Build Your Resume
            </a>

            <a
              href="#features"
              className="px-6 py-3 rounded-xl border border-indigo-200 text-indigo-50 hover:bg-indigo-500 hover:text-white transition hover-lift"
            >
              See Features
            </a>
          </div>

          <div className="fade-in delay-300 mt-10 flex justify-center md:justify-start gap-10 text-sm text-indigo-100">
            <div className="text-center md:text-left">
              <div className="text-xl font-bold text-white">98%</div>
              <div className="text-xs">Interview success rate*</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-xl font-bold text-white">10k+</div>
              <div className="text-xs">Resumes created</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-xl font-bold text-white">ATS Ready</div>
              <div className="text-xs">Optimized formats</div>
            </div>
          </div>
        </div>

        {/* RIGHT – PREVIEW CARD */}
        <div className="md:col-span-5 fade-in delay-300">
          <div className="bg-[#020617] rounded-2xl shadow-2xl p-6 relative overflow-hidden hover-lift hover-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-slate-400">Template</div>
                <div className="font-medium text-slate-100">
                  Professional — Modern
                </div>
              </div>
              <div className="text-sm text-slate-400">Preview</div>
            </div>

            <div className="mt-4 bg-[#020617] rounded-md p-4 border border-slate-800">
              <h3 className="font-semibold text-slate-100">John Doe</h3>
              <p className="text-sm text-slate-400">
                Product Manager — Acme Inc.
              </p>
              <p className="mt-3 text-sm text-slate-300">
                Experienced Product Manager with 6+ years driving teams to
                deliver user-centered products.
              </p>
              <div className="mt-3 flex gap-2">
                <span className="text-xs px-2 py-1 bg-slate-900 rounded border border-slate-700 text-slate-200">
                  Product
                </span>
                <span className="text-xs px-2 py-1 bg-slate-900 rounded border border-slate-700 text-slate-200">
                  Strategy
                </span>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center text-sm text-slate-400">
              <div>
                ATS Score:{" "}
                <span className="font-semibold text-slate-100">86</span>
              </div>
              <a
                className="px-3 py-1 rounded bg-indigo-500 text-white text-sm hover:bg-indigo-400 transition hover-lift"
                href="#features"
              >
                Use Template
              </a>
            </div>

            <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-500/40 to-purple-500/30 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
