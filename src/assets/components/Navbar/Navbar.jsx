
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

import ThemeToggle from "../DarkMode/ThemeToggle";
import Container from "../Common/Container";

const navLinks = [
  "Home",
  "About",
  "Services",
  "Features",
  "Bikes",
  "Testimonials",
  "FAQ",
  "Contact",
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
      <Container>
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}

          <div className="flex items-center gap-2">
            <span className="text-orange-500 text-3xl font-bold">
              Bike
            </span>

            <span className="text-xl font-semibold">
              Agency
            </span>
          </div>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-medium hover:text-orange-500 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Side */}

          <div className="flex items-center gap-3">

            {/* Login */}

            <Link
              to="/login"
              className="hidden md:flex px-5 py-2 rounded-xl border border-orange-500 text-orange-500 font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300"
            >
              Login
            </Link>

            {/* Signup */}

            <Link
              to="/signup"
              className="hidden md:flex px-5 py-2 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg"
            >
              Sign Up
            </Link>

            <ThemeToggle />

            <button
              className="lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <FaTimes size={22} />
              ) : (
                <FaBars size={22} />
              )}
            </button>

          </div>
        </div>
      </Container>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <Container>
            <div className="flex flex-col py-5 gap-5">

              {/* Mobile Login Signup */}

              <div className="flex gap-3 mb-4">
                <Link
                  to="/login"
                  className="flex-1 text-center py-3 rounded-xl border border-orange-500 text-orange-500 font-semibold"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="flex-1 text-center py-3 rounded-xl bg-orange-500 text-white font-semibold"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>

              {navLinks.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Navbar;