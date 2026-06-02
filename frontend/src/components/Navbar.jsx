import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="border-b border-gold-300 bg-white sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-serif text-xl text-gray-800 tracking-wide">
          ✝ Catholicordo
        </Link>
        <div className="flex gap-6 font-sans text-sm text-gray-600">
          <Link to="/" className="hover:text-gold-700 transition">Today</Link>
          <Link to="/calendar" className="hover:text-gold-700 transition">Calendar</Link>
        </div>
      </div>
    </nav>
  );
}