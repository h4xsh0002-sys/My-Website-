
export default function Contact() {
  const contacts = [
    {
      name: "Gmail",
      username: "h4xsh0002@gmail.com",
      link: "mailto:h4xsh0002@gmail.com",
      description: "Send me an email",
    },
    {
      name: "Instagram",
      username: "@h4xsh002",
      link: "https://instagram.com/h4xsh002",
      description: "Connect with me",
    },
    {
      name: "GitHub",
      username: "h4xsh0002-sys",
      link: "https://github.com/h4xsh0002-sys",
      description: "Explore my projects",
    },
    {
      name: "LinkedIn",
      username: "Harsh Kumar",
      link: "https://www.linkedin.com/in/harsh-kumar-bba73a456/",
      description: "Connect with me professionally",
    },
  ];

  return (
    <main className="relative overflow-hidden bg-[#080D1A] text-white min-h-screen px-6 md:px-16 py-20">

      {/* Background Glow */}
      <div className="absolute top-20 right-[-100px] w-80 h-80 bg-violet-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-[-100px] w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-5xl mx-auto">

        {/* Heading */}
        <section className="mb-16">
          <p className="text-cyan-400 tracking-[0.3em] text-sm mb-4">
            GET IN TOUCH
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Let's{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Connect.
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl leading-8">
            Have a project idea, an opportunity or just want
            to say hello? Feel free to connect with me.
            I'm always open to learning and meeting new people.
          </p>
        </section>

        {/* Contact Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {contacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.link}
              target={contact.name === "Gmail" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="glass neon-hover rounded-2xl p-7 block"
            >
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold">
                  {contact.name}
                </h2>

                <span className="text-cyan-400 text-xl">
                  ↗
                </span>
              </div>

              <p className="text-cyan-400 mb-3 break-all">
                {contact.username}
              </p>

              <p className="text-gray-500 text-sm">
                {contact.description}
              </p>
            </a>
          ))}

        </section>

        {/* Availability */}
        <section className="glass neon-hover rounded-2xl p-8 md:p-10 mt-16">

          <p className="text-violet-400 tracking-[0.25em] text-sm mb-4">
            OPEN TO OPPORTUNITIES
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mb-5">
            Let's Build Something{" "}
            <span className="text-cyan-400">Together.</span>
          </h2>

          <p className="text-gray-400 leading-8 max-w-3xl">
            I'm interested in development opportunities,
            collaborations and connecting with people
            who share an interest in technology.
          </p>

        </section>

      </div>
    </main>
  );
}
