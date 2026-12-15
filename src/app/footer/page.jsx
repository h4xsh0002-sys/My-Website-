
export default function Footer() {
  return (
    <footer className="relative bg-[#080D1A] text-white border-t border-cyan-400/10 mt-auto">

      {/* Top Glow */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12">

        {/* Footer Content */}
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Brand */}
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-3 tracking-wider">
              <span className="text-white">Noc</span>
              <span className="text-cyan-400 drop-shadow-[0_0_10px_#22D3EE]">
                turne
              </span>
              <span className="text-violet-500">.</span>
            </h2>

            <p className="text-gray-400 leading-7">
              Exploring ideas, building things and learning every day.
              A journey through technology, creativity and development.
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Connect With Me
            </h3>

            <div className="flex flex-wrap gap-5">

              <a
                href="mailto:h4xsh0002@gmail.com"
                className="text-gray-400 hover:text-cyan-400 transition duration-300"
              >
                Gmail ↗
              </a>

              <a
                href="https://github.com/h4xsh0002-sys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition duration-300"
              >
                GitHub ↗
              </a>

              <a
                href="https://instagram.com/h4xsh002"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-violet-400 transition duration-300"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.linkedin.com/in/harsh-kumar-bba73a456/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-violet-400 transition duration-300"
              >
                LinkedIn ↗
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 text-sm text-gray-500">

          <p>
            © 2026 Nocturne. All rights reserved.
          </p>

          <p>
            Crafted with curiosity <span className="text-cyan-400">✦</span>
          </p>

        </div>

      </div>
    </footer>
  );
}
