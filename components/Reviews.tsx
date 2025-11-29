/* eslint-disable @next/next/no-img-element */

export default function Reviews() {
  const REVIEWS = [
    {
      stars: "/assets/star.svg", // 5-star row image
      profile: "/assets/user.svg",
      name: "Emily Carter",
      role: "Marketing Specialist",
      quote:
        "ResumeCraft AI helped me rewrite my resume in minutes. I received 4 interview calls within the first week!",
    },
    {
      stars: "/assets/star.svg",
      profile: "/assets/user.svg",
      name: "Ryan Mitchell",
      role: "Full-Stack Developer",
      quote:
        "The ATS score insights were a game changer. I fixed everything instantly and finally got responses!",
    },
    {
      stars: "/assets/star.svg",
      profile: "/assets/user.svg",
      name: "Sophia Alvarez",
      role: "Product Designer",
      quote:
        "The templates are modern, clean, and very easy to customize. Highly recommended!",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-[#050816]">
      <div className="container">
        <h2 className="text-3xl font-bold fade-in text-center md:text-left">
          What Our Users Say
        </h2>
        <p className="subtext text-sm max-w-xl mt-3 fade-in text-center md:text-left">
          Real feedback from professionals who landed interviews using ResumeCraft AI.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          {REVIEWS.map((review, index) => (
            <div
              key={index}
              className="bg-[#111827] p-8 rounded-2xl shadow-md hover:shadow-xl hover-lift hover-card fade-in border border-slate-800 transition"
            >
              <img
                src={review.stars}
                alt="5 star rating"
                className="h-6 w-auto mb-4 fade-in"
              />
              <p className="text-slate-200 text-sm leading-relaxed mb-6">
                {review.quote}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={review.profile}
                  alt="User"
                  className="h-10 w-10 rounded-full border border-slate-600 bg-slate-900 fade-in"
                />
                <div>
                  <p className="font-semibold text-slate-100 text-sm">
                    {review.name}
                  </p>
                  <p className="text-slate-400 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
