
export default function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Tailwind CSS",
    "Java",
  ];

  const tools = [
    "VS Code",
    "Git & GitHub",
    "MongoDB Compass",
    "Node.js",
  ];

  const aiTools = [
    "ChatGPT",
    "Claude AI",
    "Google Gemini",
    "Perplexity AI",
    "Grok",
  ];

  const cardStyle =
    "bg-[#151F38]/70 border border-cyan-400/10 rounded-xl p-5 text-center transition-all duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_20px_#22D3EE22] hover:-translate-y-1";

  return (
    <main className="relative overflow-hidden bg-[#080D1A] text-white min-h-screen px-6 md:px-16 py-20">

      {/* Background Glow */}
      <div className="absolute top-20 right-[-100px] w-80 h-80 bg-violet-600/10 rounded-full blur-[120px]" />

      <div className="absolute top-[600px] left-[-100px] w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-5xl mx-auto">

        {/* Heading */}
        <section className="mb-20">

          <p className="text-cyan-400 tracking-[0.3em] text-sm mb-4">
            GET TO KNOW ME
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Me.
            </span>
          </h1>

          <p className="text-gray-400 text-lg leading-8 max-w-3xl">
            I'm Harsh Kumar, a BCA graduate and aspiring
            Full-Stack Developer passionate about web
            development and technology. I enjoy exploring
            new technologies, building practical projects,
            solving problems through code, and continuously
            improving my development skills.

            My goal is to keep improving my skills and become
            a better developer with every project I build.
          </p>

        </section>

        {/* Education */}
        <section className="mb-20">

          <h2 className="text-3xl font-bold mb-8">
            Education
          </h2>

          <div className="glass neon-hover rounded-2xl p-7 md:p-9">

            <p className="text-cyan-400 text-sm tracking-widest mb-3">
              2022 - 2025
            </p>

            <h3 className="text-xl md:text-2xl font-semibold mb-3">
              Bachelor of Computer Applications (BCA)
            </h3>

            <p className="text-violet-400 mb-4">
              Guru Nanak Dev University
            </p>

            <p className="text-gray-400 leading-7">
              Focused on computer applications, programming
              and software development.
            </p>

          </div>

        </section>

        {/* Technical Skills */}
        <section className="mb-20">

          <p className="text-cyan-400 tracking-widest text-sm mb-3">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl font-bold mb-5">
            Technical{" "}
            <span className="text-cyan-400">Skills.</span>
          </h2>

          <p className="text-gray-400 mb-8">
            Technologies and languages I'm learning and working with.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

            {skills.map((skill, index) => (
              <div key={index} className={cardStyle}>
                <p className="font-medium text-gray-200">
                  {skill}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* Tools */}
        <section className="mb-20">

          <h2 className="text-3xl font-bold mb-8">
            Tools I{" "}
            <span className="text-violet-400">Use.</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

            {tools.map((tool, index) => (
              <div key={index} className={cardStyle}>
                <p className="font-medium text-gray-200">
                  {tool}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* AI Tools */}
        <section className="mb-20">

          <h2 className="text-3xl font-bold mb-5">
            AI Tools I{" "}
            <span className="text-cyan-400">Use.</span>
          </h2>

          <p className="text-gray-400 mb-8">
            AI tools that help me learn, research and improve my productivity.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

            {aiTools.map((tool, index) => (
              <div key={index} className={cardStyle}>
                <p className="font-medium text-gray-200">
                  {tool}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* Current Focus */}
        <section className="glass neon-hover rounded-2xl p-7 md:p-10">

          <p className="text-violet-400 mb-4 tracking-[0.25em] text-sm">
            CURRENTLY EXPLORING
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Always Learning.
            <span className="text-cyan-400"> Always Building.</span>
          </h2>

          <p className="text-gray-400 leading-8">
            Currently exploring Next.js, backend development
            and database integration. I'm also working on
            personal projects to improve my practical
            development skills.
          </p>

        </section>

      </div>

    </main>
  );
}
