/* eslint-disable @next/next/no-img-element */

export default function Pricing() {
  const PLANS = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for first-time job seekers.",
      features: ["1 Resume Template", "Basic AI Suggestions", "PDF Download"],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "₹249",
      description: "Everything you need to stand out.",
      features: [
        "All Resume Templates",
        "Advanced AI Rewriting",
        "ATS Score Checker",
        "Unlimited Downloads",
      ],
      highlighted: true,
    },
    {
      name: "Premium",
      price: "₹499",
      description: "For serious professionals.",
      features: [
        "Everything in Pro",
        "Custom Resume Review",
        "Priority AI Enhancements",
        "Future Updates Included",
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-[#050816]">
      <div className="container">
        <h2 className="text-3xl font-bold fade-in text-center md:text-left">
          Simple Pricing for Every Job Seeker
        </h2>
        <p className="subtext text-sm max-w-xl mt-3 fade-in text-center md:text-left">
          Choose a plan that fits your needs. No hidden fees.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          {PLANS.map((plan, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl transition hover-lift hover-card fade-in border shadow-md bg-[#111827] ${
                plan.highlighted
                  ? "border-purple-500 shadow-xl"
                  : "border-slate-800"
              }`}
            >
              <h3
                className={`text-xl font-bold ${
                  plan.highlighted ? "text-purple-400" : "text-white"
                }`}
              >
                {plan.name}
              </h3>

              <p className="text-4xl font-extrabold text-indigo-300 mt-4">
                {plan.price}
              </p>

              <p className="text-sm text-slate-300 mt-2">{plan.description}</p>

              <ul className="mt-6 space-y-2 text-sm text-slate-200">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-purple-500 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full py-3 rounded-xl font-semibold transition hover-lift ${
                  plan.highlighted
                    ? "bg-[#6C63FF] text-white hover:bg-[#5a52d4]"
                    : "border border-slate-500 text-slate-100 hover:bg-slate-800"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
