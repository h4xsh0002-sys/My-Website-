
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#080D1A] text-white min-h-screen">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-[-100px] w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]" />

      <div className="absolute top-40 right-[-100px] w-96 h-96 bg-violet-600/10 rounded-full blur-[140px]" />

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-28 md:py-36 text-center">

        <div className="inline-block border border-cyan-400/30 bg-cyan-400/5 rounded-full px-5 py-2 mb-8">

          <p className="text-cyan-400 text-sm tracking-[0.25em]">
            WELCOME TO MY SPACE
          </p>

        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">

          Hello, I'm{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_#22D3EE55]">
            Harsh.
          </span>

        </h1>

        <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
          Aspiring Full-Stack Developer
        </h2>

        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-8">
          A curious mind exploring technology, creativity and new ideas.
          I love building things, learning new skills and discovering
          something new every day.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5">

          <Link
            href="/about"
            className="px-8 py-3 rounded-lg font-semibold text-[#080D1A] bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_20px_#22D3EE55] hover:shadow-[0_0_30px_#22D3EE99] hover:scale-105 transition duration-300"
          >
            Explore My World ↗
          </Link>

          <Link
            href="/contact"
            className="px-8 py-3 rounded-lg font-semibold border border-violet-500/60 text-violet-300 hover:bg-violet-500/10 hover:shadow-[0_0_20px_#8B5CF655] transition duration-300"
          >
            Contact Me
          </Link>

        </div>

        {/* Decorative Line */}
        <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-20 shadow-[0_0_15px_#22D3EE]" />

      </section>

      {/* About Section */}
      <section className="relative max-w-5xl mx-auto px-6 pb-28">

        <div className="glass neon-hover rounded-2xl p-8 md:p-12">

          <p className="text-cyan-400 text-sm tracking-[0.25em] mb-4">
            DISCOVER MY STORY
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            A Little About{" "}
            <span className="text-violet-400">Me.</span>
          </h2>

          <p className="text-gray-400 leading-8 text-lg">
            Just a boy who enjoys working with code and turning
            ideas into reality. Currently exploring web development,
            learning new technologies and building personal projects.
          </p>

          <Link
            href="/about"
            className="inline-block mt-8 text-cyan-400 hover:text-violet-400 transition duration-300"
          >
            Read More About Me →
          </Link>

        </div>

      </section>

    </main>
  );
}