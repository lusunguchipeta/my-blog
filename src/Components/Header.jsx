import Lue from "../assets/Lusue.jpeg";

export default function Header() {
  return (
    <header className="bg-pink-700 text-white px-6 py-4 flex items-center justify-between">
      {/* LEFT: Profile */}
      <div className="flex-1 flex justify-start">
        <img
          src={Lue}
          alt="LOGO"
          className="w-12 h-12 rounded-full border-2 border-white object-cover"
        />
      </div>

      {/* CENTER: Title */}
      <h1 className="flex-1 text-center text-2xl font-bold">
        Lusungu’s Blog 🌿
      </h1>

      {/* RIGHT: Nav */}
      <nav className="flex-1 flex justify-end gap-6">
        <a href="#home" className="text-white font-semibold hover:underline">
          Home
        </a>
        <a href="#about" className="text-white font-semibold hover:underline">
          About
        </a>
        <a href="#contact" className="text-white font-semibold hover:underline">
          Contact
        </a>
      </nav>
    </header>
  );
}
