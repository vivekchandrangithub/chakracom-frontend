import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 md:px-12">
        {/* Logo */}
        <div className="font-extrabold text-2xl text-blue-600 tracking-wide">
          Chakra<span className="text-gray-800">Com</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <a href="/" className="hover:text-blue-600 transition-colors duration-300">
            Home
          </a>
          <a href="/about" className="hover:text-blue-600 transition-colors duration-300">
            About Us
          </a>
          <a href="/achievements" className="hover:text-blue-600 transition-colors duration-300">
            Achievements
          </a>
          <a href="/portfolio" className="hover:text-blue-600 transition-colors duration-300">
            Portfolio
          </a>
          <a href="/contact" className="hover:text-blue-600 transition-colors duration-300">
            Contact
          </a>
        </nav>

        {/* Get Quote Button */}
        <button className="ml-4 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-5 py-2 rounded-full transition duration-300">
          Get Quote
        </button>
      </div>
    </header>
  );
};

export default Header;
