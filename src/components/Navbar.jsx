import React, { useState } from 'react';
import { Monitor, Menu, X, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/#courses', label: 'Courses' },
    { path: '/#contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 transition-colors duration-300 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-lg shadow-lg shadow-teal-500/30">
              <Monitor size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-heading tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">SSC</h1>
              <p className="text-[10px] uppercase tracking-widest font-bold text-teal-600 dark:text-teal-400">Shree Shyam Computers</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              item.path.startsWith('/#') ? (
                <a 
                  key={item.label} 
                  href={item.path} 
                  className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <Link 
                  key={item.label} 
                  to={item.path} 
                  className={`text-sm font-medium transition-colors ${isActive(item.path) ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400'}`}
                >
                  {item.label}
                </Link>
              )
            ))}
            
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <a href="#contact" className="px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20">
              Join Now
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button onClick={toggleMenu} className="text-slate-600 dark:text-slate-300 p-2">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 absolute w-full shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {menuItems.map((item) => (
               item.path.startsWith('/#') ? (
                <a key={item.label} href={item.path} onClick={toggleMenu} className="block px-3 py-3 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
                  {item.label}
                </a>
               ) : (
                <Link key={item.label} to={item.path} onClick={toggleMenu} className="block px-3 py-3 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
                  {item.label}
                </Link>
               )
            ))}
            <a href="#contact" onClick={toggleMenu} className="block px-3 py-3 text-center mt-4 bg-teal-600 text-white font-bold rounded-lg shadow-lg shadow-teal-500/25">
              Join a Batch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
