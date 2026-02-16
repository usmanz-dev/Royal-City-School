import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const navigate = useNavigate(); // 🔹 Add useNavigate

  return (
    <>
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-100">
        <div className="max-w-7xl mt-2 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => navigate('/')} // 🔹 Redirect on logo click
            >
              <img
                src="https://rcs.edu.pk/images/logo3.png"
                alt="Royal City School Logo"
                className="h-20 w-auto object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Royal City School
                </h1>
                <p className="text-xs text-gray-600">Excellence in Education</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 relative">
              <NavLink to="/Home" className="nav-link active">
                Home
              </NavLink>
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
              <div className="group relative">
                <NavLink to="/Admissions" className="nav-link">
                  Programs
                </NavLink>
              </div>
              <NavLink to="/gallery" className="nav-link">
                Gallery
              </NavLink>
              <NavLink to="/News" className="nav-link">
                News
              </NavLink>
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
              <NavLink to="/contact">
                <div className="w-full mt-[-4px] bg-transparent border-2 border-white text-blue-700 px-6 py-2 rounded-full font-semibold relative overflow-hidden shadow-md transition-all duration-500 ease-in-out hover:scale-105 hover:text-white hover:shadow-lg active:scale-95 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-yellow-400 before:to-yellow-500 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-full hover:before:left-0 text-center">
                  Apply Now
                </div>
              </NavLink>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100">
              <div className="px-4 pt-4 pb-6 space-y-3">
                <NavLink to="/Home" className="block px-1 py-1 text-gray-700 hover:text-blue-600 font-medium">Home</NavLink>
                <NavLink to="/about" className="block px-1 py-1 text-gray-700 hover:text-blue-600 font-medium">About</NavLink>
                <NavLink to="/Admissions" className="block px-1 py-1 text-gray-700 hover:text-blue-600 font-medium">Programs</NavLink>
                <NavLink to="/gallery" className="block px-1 py-1 text-gray-700 hover:text-blue-600 font-medium">Gallery</NavLink>
                <NavLink to="/News" className="block px-1 py-1 text-gray-700 hover:text-blue-600 font-medium">News</NavLink>
                <NavLink to="/contact" className="block px-1 py-1 text-gray-700 hover:text-blue-600 font-medium">Contact</NavLink>
                <NavLink to="/contact" className="block">
                  <div className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 rounded-full font-semibold text-center">
                    Apply Now
                  </div>
                </NavLink>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

export default Header;
