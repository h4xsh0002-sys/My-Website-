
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
  ];

  return (
    <main className="bg-gray-950 text-white min-h-screen px-6 md:px-16 py-20">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <section className="mb-14">
          <p className="text-orange-400 tracking-widest mb-3">
            GET IN TOUCH
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Let's <span className="text-orange-400">Connect.</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl leading-8">
            Have a project idea, an opportunity or just want
            to say hello? Feel free to connect with me.
            I'm always open to learning and meeting new people.
          </p>
        </section>

        {/* Contact Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {contacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.link}
              target={contact.name === "Gmail" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="bg-gray-900 border border-gray-800
              rounded-xl p-6 hover:border-orange-400
              transition duration-300"
            >
              <h2 className="text-xl font-bold mb-3">
                {contact.name}
              </h2>

              <p className="text-orange-400 mb-2 break-all">
                {contact.username}
              </p>

              <p className="text-gray-500 text-sm">
                {contact.description}
              </p>
            </a>

          ))}

{/* LinkedIn */}
<a
  href="https://www.linkedin.com/in/harsh-kumar-bba73a456/"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gray-900 border border-gray-800
  rounded-xl p-6 hover:border-orange-400
  transition duration-300"
>
  <h2 className="text-xl font-bold mb-3">
    LinkedIn
  </h2>

  <p className="text-orange-400 mb-2">
    Harsh Kumar
  </p>

  <p className="text-gray-500 text-sm">
    Connect with me professionally.
  </p>
</a>


        </section>

        {/* Availability */}
        <section className="mt-16 bg-gray-900 border border-gray-800
        rounded-xl p-8">

          <p className="text-orange-400 tracking-widest text-sm mb-3">
            OPEN TO OPPORTUNITIES
          </p>

          <h2 className="text-2xl font-bold mb-4">
            Let's Build Something Together.
          </h2>

          <p className="text-gray-400 leading-7">
            I'm interested in development opportunities,
            collaborations and connecting with people
            who share an interest in technology.
          </p>

        </section>

      </div>

    </main>
  );
}
