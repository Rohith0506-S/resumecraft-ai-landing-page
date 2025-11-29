/* eslint-disable @next/next/no-img-element */

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#050816]">
      <div className="container max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT INFO */}
        <div className="space-y-8 fade-in">
          <h2 className="text-3xl font-bold">Get in Touch</h2>
          <p className="subtext text-sm max-w-md">
            Have a question, need help, or want to give feedback? Our team is
            here for you.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <img src="/assets/user.svg" alt="Support" className="h-8 w-8" />
              <div>
                <h3 className="font-semibold text-white">Support Team</h3>
                <p className="text-sm text-slate-300">
                  We reply within 24 hours.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <img src="/assets/email.svg" alt="Email" className="h-8 w-8" />
              <div>
                <h3 className="font-semibold text-white">Email</h3>
                <p className="text-sm text-slate-300">support@resumecraft.ai</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <img src="/assets/ai.svg" alt="Business" className="h-8 w-8" />
              <div>
                <h3 className="font-semibold text-white">
                  Business Inquiries
                </h3>
                <p className="text-sm text-slate-300">
                  contact@resumecraft.ai
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="space-y-5 bg-[#111827] p-8 rounded-2xl shadow-lg border border-slate-800 hover-lift hover-card fade-in">
          <div>
            <label className="text-sm font-medium text-slate-200">Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="mt-1 w-full p-3 rounded-md border border-slate-700 bg-slate-950 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-1 w-full p-3 rounded-md border border-slate-700 bg-slate-950 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">
              Message
            </label>
            <textarea
              rows={4}
              placeholder="How can we help?"
              className="mt-1 w-full p-3 rounded-md border border-slate-700 bg-slate-950 text-slate-100 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#6C63FF] text-white font-semibold shadow-md hover:bg-[#5a52d4] transition hover-lift"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
