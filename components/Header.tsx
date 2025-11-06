import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#target', label: 'Our Focus' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18M5.47 7.47l-1.94-1.94M18.53 7.47l1.94-1.94M5.47 16.53l-1.94 1.94M18.53 16.53l1.94 1.94" />
          </svg>
          <span className="text-2xl font-bold text-slate-900">Pro-Tutor AI</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center space-x-2">
            <button className="text-indigo-600 font-semibold py-2 px-4 rounded-lg hover:bg-indigo-50 transition-colors duration-300">Log In</button>
            <button className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-300 shadow-sm">Sign Up Free</button>
        </div>
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-slate-600 hover:text-indigo-600 w-8 h-8 flex flex-col justify-center items-center space-y-1.5"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className={`block w-6 h-0.5 bg-current rounded-full transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current rounded-full transition duration-150 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-6 h-0.5 bg-current rounded-full transform transition duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden bg-white overflow-hidden transition-all ease-in-out duration-500 ${isMenuOpen ? 'max-h-96 border-t border-slate-200' : 'max-h-0'}`}>
        <nav className="flex flex-col px-6 py-4">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`py-2 text-slate-600 hover:text-indigo-600 transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
              style={{ transitionDelay: `${75 * index + 100}ms` }}
            >
              {link.label}
            </a>
          ))}
          <div className="border-t border-slate-200 my-4"></div>
          <div className="flex flex-col space-y-2">
             <button
              className={`text-left text-indigo-600 font-semibold py-2 px-3 rounded-lg hover:bg-indigo-50 transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
              style={{ transitionDelay: `${75 * navLinks.length + 100}ms` }}
            >
              Log In
            </button>
            <button
              className={`bg-indigo-600 text-white font-semibold py-2 px-3 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-sm ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
              style={{ transitionDelay: `${75 * (navLinks.length + 1) + 100}ms` }}
            >
              Sign Up Free
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
