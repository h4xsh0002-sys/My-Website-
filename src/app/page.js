export default function Home() {
  return (
    <main className="bg-gray-950 text-white min-h-screen px-10 py-20">

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center py-20">

        <p className="text-orange-400 mb-4 tracking-widest">
          WELCOME TO MY SPACE
        </p>

        <h1 className="text-5xl font-bold mb-6">
          Hello, I'm <span className="text-orange-400">Harsh.</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
          A curious mind exploring technology, creativity and new ideas.
          I love building things, learning new skills and discovering
          something new every day.
        </p>

        <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold">
          Explore My World
        </button>

      </section>

      {/* About Section */}
      <section className="max-w-5xl mx-auto mt-16">

        <h2 className="text-3xl font-bold mb-5">
          A Little About Me
        </h2>

        <p className="text-gray-400 leading-7">
          Just a boy who enjoys working with code and turning
          ideas into reality. Currently exploring web development,
          learning new technologies and building personal projects.
        </p>

      </section>

    </main>
  );
}
