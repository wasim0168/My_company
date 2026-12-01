import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact', path: '/contact' },
];

const linkClass = ({ isActive }) =>
  `block py-2 text-[15px] ${
    isActive ? 'font-semibold text-amber-400' : 'text-gray-100 hover:text-amber-400'
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-black">
      <div className="mx-auto flex h-16 max-w-270 items-center justify-between px-6">
        <Link to="/" onClick={close} className="flex items-center">
          <img src={logo} alt="Resicode Solutions" className="h-14 w-auto" />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.path} to={l.path} end={l.path === '/'} className={linkClass}>
              {l.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 min-w-11 rounded-md border border-gray-600 px-3 text-[15px] text-gray-100 hover:border-amber-400 md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile links */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-gray-800 bg-black px-6 py-2 md:hidden">
          {navLinks.map((l) => (
            <NavLink key={l.path} to={l.path} end={l.path === '/'} onClick={close} className={linkClass}>
              {l.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;