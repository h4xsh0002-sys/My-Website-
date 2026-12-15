
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-6 mt-auto">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-2xl font-bold mb-2">
          Nocturne
        </h2>

        <p className="text-gray-400 mb-5">
          Exploring ideas, building things and learning every day.
        </p>

        <div className="flex flex-wrap gap-5 mb-6">

          <a
            href="mailto:h4xsh0002@gmail.com"
            className="hover:text-orange-400"
          >
            Gmail
          </a>

          <a
            href="https://github.com/h4xsh0002-sys"
            target="_blank"
            className="hover:text-orange-400"
          >
            GitHub
          </a>

          <a
            href="https://instagram.com/h4xsh002"
            target="_blank"
            className="hover:text-orange-400"
          >
            Instagram
          </a>

        </div>

        <hr className="border-gray-700 mb-4" />

        <div className="flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-500">

          <p>
            © 2026 Nocturne. All rights reserved.
          </p>

          <p>
            Made with curiosity
          </p>

        </div>

      </div>

    </footer>
  );
}
