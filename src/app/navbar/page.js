export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 px-10 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Nocturne
      </h1>

      <div className="flex gap-4">
        <span>Home</span>
        <span>About</span>
        <span>Contact</span>
      </div>

    </nav>
  );
}