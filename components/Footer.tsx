/* eslint-disable @next/next/no-img-element */

export default function Footer() {
  return (
    <footer className="bg-[#020617] text-gray-300 py-16 fade-in mt-10">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* BRAND */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo.svg"
              className="h-10 w-10 rounded-md"
              alt="ResumeCraft Logo"
            />
            <h2 className="text-xl font-bold text-white">ResumeCraft AI</h2>
          </div>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Build modern, ATS-friendly resumes powered by AI. Designed to help
            you land interviews faster.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#features" className="hover:text-white hover-lift transition">
                Features
              </a>
            </li>
            <li>
              <a href="#highlights" className="hover:text-white hover-lift transition">
                Highlights
              </a>
            </li>
            <li>
              <a href="#reviews" className="hover:text-white hover-lift transition">
                Reviews
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white hover-lift transition">
                Pricing
              </a>
            </li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#contact" className="hover:text-white hover-lift transition">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover-lift transition">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover-lift transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover-lift transition">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-white font-semibold mb-4">Get in Touch</h3>

          <div className="flex items-center gap-3 mb-4 hover-lift transition">
            <img src="/assets/email.svg" className="h-6 w-6" alt="Email" />
            <p className="text-sm text-gray-300">support@resumecraft.ai</p>
          </div>

          <div className="flex items-center gap-3 hover-lift transition">
            <img src="/assets/user.svg" className="h-6 w-6" alt="Business" />
            <p className="text-sm text-gray-300">contact@resumecraft.ai</p>
          </div>
        </div>
      </div>

      <div className="mt-16 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ResumeCraft AI. All rights reserved.
      </div>
    </footer>
  );
}
