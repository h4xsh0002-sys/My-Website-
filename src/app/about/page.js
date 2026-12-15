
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

  return (
    <main className="bg-gray-950 text-white min-h-screen px-6 md:px-16 py-16">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <section className="mb-16">
          <p className="text-orange-400 tracking-widest mb-3">
            GET TO KNOW ME
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-orange-400">Me.</span>
          </h1>

          <p className="text-gray-400 text-lg leading-8 max-w-3xl">
            I'm Harsh Kumar, a BCA graduate and aspiring Full-Stack Developer passionate about web development and technology. I enjoy exploring new technologies, building practical projects, solving problems through code, and continuously improving my development skills.

            My goal is to keep improving my skills and become
            a better developer with every project I build.
          </p>
        </section>


        {/* Education */}
        <section className="mb-16">

          <h2 className="text-2xl font-bold mb-6">
            Education
          </h2>

          <div className="border border-gray-800 bg-gray-900 rounded-xl p-6">

            <p className="text-orange-400 text-sm mb-2">
              2022 - 2025
            </p>

            <h3 className="text-xl font-semibold mb-2">
              Bachelor of Computer Applications (BCA)
            </h3>

            <p className="text-gray-400">
              Guru Nanak Dev University
            </p>

            <p className="text-gray-500 text-sm mt-3">
              Focused on computer applications, programming
              and software development.
            </p>

          </div>
        </section>


        {/* Technical Skills */}
        <section className="mb-16">

          <h2 className="text-2xl font-bold mb-6">
            Technical Skills
          </h2>

          <p className="text-gray-400 mb-6">
            Technologies and languages I'm learning and working with.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800
                rounded-lg p-4 text-center
                hover:border-orange-400 transition"
              >
                <p className="font-medium">
                  {skill}
                </p>
              </div>
            ))}

          </div>
        </section>


        {/* Tools */}
        <section className="mb-16">

          <h2 className="text-2xl font-bold mb-6">
            Tools I Use
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

            {tools.map((tool, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800
                rounded-lg p-4 text-center
                hover:border-orange-400 transition"
              >
                {tool}
              </div>
              
            ))}

          </div>
        </section>


{/* AI Tools */}
<section className="mb-16">

  <h2 className="text-2xl font-bold mb-6">
    AI Tools I Use
  </h2>

  <p className="text-gray-400 mb-6">
    AI tools that help me learn, research and improve my productivity.
  </p>

  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

    {aiTools.map((tool, index) => (
      <div
        key={index}
        className="bg-gray-900 border border-gray-800
        rounded-lg p-4 text-center
        hover:border-orange-400 transition"
      >
        <p className="font-medium">
          {tool}
        </p>
      </div>
    ))}

  </div>

</section>

        {/* Current Focus */}
        <section className="bg-gray-900 border border-gray-800
        rounded-xl p-6 md:p-8">

          <p className="text-orange-400 mb-3 tracking-widest text-sm">
            CURRENTLY EXPLORING
          </p>

          <h2 className="text-2xl font-bold mb-4">
            Always Learning. Always Building.
          </h2>

          <p className="text-gray-400 leading-7">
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
