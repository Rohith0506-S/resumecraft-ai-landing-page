import Link from "next/link";
import Image from "next/image";
import Contact from './Contact';

export default function Navbar() {
  return (
    <header className="border-b border-white/20 backdrop-blur sticky top-0 z-30">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-white flex items-center justify-center shadow">
            <Image src="/logo.svg" alt="ResumeCraft logo" width={24} height={24} />
          </div>
          <span className="text-white font-semibold">ResumeCraft AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-white/90">
          <a href="#features" className="hover:underline">Features</a>
          <a href="#highlights" className="hover:underline">Highlights</a>
          <a href="#reviews" className="hover:underline">Reviews</a>
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href="#contact" className="px-4 py-2 rounded-full bg-white text-indigo-700 font-medium">Get Started</a>
        </nav>
      </div>
    </header>
  );
}
