import { Building2 } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black text-white py-4 px-8 shadow-lg gold-border-navbar">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Building2 className="w-6 h-6 text-amber-600" />
          <h1 className="text-amber-500 font-bold text-xl">PropertyHunter</h1>
        </div>

        {/* Nav Links */}
        <nav className="flex items-center gap-8">
          <a href="#home" className="text-white hover:text-amber-500 transition">Home</a>
          <a href="#listings" className="text-white hover:text-amber-500 transition">Listings</a>
          <a href="#login" className="text-white hover:text-amber-500 transition">Login</a>
          <a href="#signup" className="bg-amber-600 text-black px-4 py-2 rounded hover:bg-amber-500 transition">
            Signup
          </a>
        </nav>

      </div>
    </header>
  );
}
