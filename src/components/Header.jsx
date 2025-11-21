import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-white shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <a href="#" className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300 shadow-lg">
                    <span className="text-2xl font-bold text-white">N</span>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-300"></div>
                </div>
                <div className="hidden sm:block">
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    NextGen
                  </span>
                  <div className="text-xs text-gray-500 font-medium -mt-1">
                    Digital Solutions
                  </div>
                </div>
              </a>
            </div>

            <div className="hidden lg:flex items-center space-x-1 gap-4">
              <NavLink
                to={"/home"}
                className={({ isActive, isPending }) =>
                  isPending
                    ? "Hover"
                    : isActive
                    ? "text-blue-600 transition-colors duration-300 border-b-3 "
                    : ""
                }
              >
                Home
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </NavLink>

              <div className="relative group">
                <button className="flex items-center px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors duration-300">
                  Services
                  <ChevronDown
                    size={16}
                    className="ml-1 group-hover:rotate-180 transition-transform duration-300"
                  />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                  <div className="p-2">
                    <a
                      href="#"
                      className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
                    >
                      <div className="font-medium">Web Development</div>
                      <div className="text-xs text-gray-500 mt-1">
                        Custom websites & apps
                      </div>
                    </a>
                    <a
                      href="#"
                      className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
                    >
                      <div className="font-medium">UI/UX Design</div>
                      <div className="text-xs text-gray-500 mt-1">
                        Beautiful interfaces
                      </div>
                    </a>
                    <a
                      href="#"
                      className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
                    >
                      <div className="font-medium">Digital Marketing</div>
                      <div className="text-xs text-gray-500 mt-1">
                        Grow your business
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <NavLink
                to={"/Portfolio"}
                className={({isActive}) => isActive ? "text-blue-600 transition-colors duration-300 border-b-3" : ""}
              >
                Portfolio
              </NavLink>

              <NavLink
                to={"/about"}
                className={({isActive}) => isActive ? "text-blue-600 transition-colors duration-300 border-b-3" : ""}
              >
                About
                
              </NavLink>

              <NavLink
                to={"/contact"}
                 className={({ isActive}) =>
                  isActive ? "text-blue-600 transition-colors duration-300 border-b-3" : "text-black"
                }
              >
                Contact
                
              </NavLink>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <button className="px-5 py-2.5 text-gray-700 font-medium hover:text-blue-600 transition-colors duration-300">
                Sign In
              </button>
              <button className="relative px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl overflow-hidden group shadow-lg hover:shadow-xl transition-shadow duration-300">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? "max-h-screen pb-6" : "max-h-0"
            }`}
          >
            <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
              <a
                href="#"
                className="px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
              >
                Home
              </a>
              <a
                href="#"
                className="px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
              >
                Services
              </a>
              <a
                href="#"
                className="px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
              >
                Portfolio
              </a>
              <a
                href="#"
                className="px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
              >
                About
              </a>
              <a
                href="#"
                className="px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all duration-200"
              >
                Contact
              </a>
              <div className="pt-4 space-y-2">
                <button className="w-full px-6 py-3 text-gray-700 font-medium border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
                  Sign In
                </button>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
