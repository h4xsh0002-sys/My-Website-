
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-cyan-400/10 bg-[#080D1A]/80 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wider">
          <span className="text-white">Noc</span>
          <span className="text-cyan-400 drop-shadow-[0_0_10px_#22D3EE]">
            turne
          </span>
          <span className="text-violet-500">.</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6 md:gap-10">

          <Link
            href="/"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_8px_#22D3EE]"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_8px_#22D3EE]"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_8px_#22D3EE]"
          >
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
}
